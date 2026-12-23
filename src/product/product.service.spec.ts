import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductService } from './product.service.js';

const newProduct = { name: 'Монитор 27"', sku: 'PRD-100', category: 'Периферия', price: 99990, stock: 10 };

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductService],
    }).compile();

    service = module.get(ProductService);
  });

  describe('findAll', () => {
    it('returns all products with a computed status', () => {
      const products = service.findAll();

      expect(products).toHaveLength(5);
      expect(products.find((p) => p.id === 1)?.status).toBe('in_stock'); // stock 24
      expect(products.find((p) => p.id === 2)?.status).toBe('low_stock'); // stock 5
      expect(products.find((p) => p.id === 3)?.status).toBe('out_of_stock'); // stock 0
    });

    it('filters by search across name, sku and category, case-insensitive', () => {
      expect(service.findAll({ search: 'КЛАВИАТ' }).map((p) => p.id)).toEqual([2]);
      expect(service.findAll({ search: 'prd-005' }).map((p) => p.id)).toEqual([5]);
      expect(service.findAll({ search: 'аксессуары' }).map((p) => p.id)).toEqual([2, 3]);
    });

    it('filters by status', () => {
      expect(service.findAll({ status: 'low_stock' }).map((p) => p.id)).toEqual([2, 5]);
    });
  });

  describe('findOne', () => {
    it('throws NotFoundException for an unknown id', () => {
      expect(() => service.findOne(999)).toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('assigns a new id and computes the status', () => {
      const created = service.create(newProduct);

      expect(created).toEqual({ ...newProduct, id: 6, status: 'in_stock' });
      expect(service.findOne(6)).toEqual(created);
    });

    it('rejects a duplicate sku', () => {
      expect(() => service.create({ ...newProduct, sku: 'PRD-001' })).toThrow(ConflictException);
    });
  });

  describe('update', () => {
    it('updates fields and recomputes the status', () => {
      const updated = service.update(1, { stock: 0 });

      expect(updated.stock).toBe(0);
      expect(updated.status).toBe('out_of_stock');
      expect(updated.name).toBe('Беспроводные наушники');
    });

    it('allows keeping the product own sku', () => {
      expect(() => service.update(1, { sku: 'PRD-001' })).not.toThrow();
    });

    it('rejects a sku taken by another product', () => {
      expect(() => service.update(1, { sku: 'PRD-002' })).toThrow(ConflictException);
    });

    it('throws NotFoundException for an unknown id', () => {
      expect(() => service.update(999, { stock: 1 })).toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('removes the product', () => {
      service.remove(1);

      expect(() => service.findOne(1)).toThrow(NotFoundException);
      expect(service.findAll()).toHaveLength(4);
    });

    it('throws NotFoundException for an unknown id', () => {
      expect(() => service.remove(999)).toThrow(NotFoundException);
    });
  });
});
