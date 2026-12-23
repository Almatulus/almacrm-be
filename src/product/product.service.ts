import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PRODUCTS_MOCK } from './product.mock.js';
import type { CreateProduct, ProductQuery, UpdateProduct } from './product.schemas.js';
import type { Product, ProductRecord, ProductStatus } from './product.types.js';

/** Остаток, при котором (и ниже) товар считается заканчивающимся. */
export const LOW_STOCK_THRESHOLD = 5;

@Injectable()
export class ProductService {
  // Хранилище в памяти: сбрасывается при перезапуске. Заменится на БД.
  private products: ProductRecord[] = PRODUCTS_MOCK.map((p) => ({ ...p }));
  private nextId = Math.max(0, ...this.products.map((p) => p.id)) + 1;

  findAll(query: ProductQuery = {}): Product[] {
    const search = query.search?.toLowerCase();

    return this.products
      .map((record) => this.toProduct(record))
      .filter((product) => {
        const matchesSearch =
          !search ||
          product.name.toLowerCase().includes(search) ||
          product.sku.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search);
        const matchesStatus = !query.status || product.status === query.status;

        return matchesSearch && matchesStatus;
      });
  }

  findOne(id: number): Product {
    return this.toProduct(this.getRecord(id));
  }

  create(data: CreateProduct): Product {
    this.assertSkuIsFree(data.sku);

    const record: ProductRecord = { id: this.nextId++, ...data };
    this.products.push(record);

    return this.toProduct(record);
  }

  update(id: number, data: UpdateProduct): Product {
    const record = this.getRecord(id);
    if (data.sku !== undefined) {
      this.assertSkuIsFree(data.sku, id);
    }

    Object.assign(record, data);

    return this.toProduct(record);
  }

  remove(id: number): void {
    const record = this.getRecord(id);
    this.products = this.products.filter((p) => p !== record);
  }

  private getRecord(id: number): ProductRecord {
    const record = this.products.find((p) => p.id === id);
    if (!record) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return record;
  }

  private assertSkuIsFree(sku: string, exceptId?: number): void {
    const taken = this.products.some((p) => p.sku === sku && p.id !== exceptId);
    if (taken) {
      throw new ConflictException(`Product with SKU "${sku}" already exists`);
    }
  }

  private toProduct(record: ProductRecord): Product {
    return { ...record, status: this.getStatus(record.stock) };
  }

  private getStatus(stock: number): ProductStatus {
    if (stock === 0) return 'out_of_stock';
    if (stock <= LOW_STOCK_THRESHOLD) return 'low_stock';
    return 'in_stock';
  }
}
