import type { ProductRecord } from './product.types.js';

// Временные данные, пока нет БД. Статус не хранится — его вычисляет сервис.
export const PRODUCTS_MOCK: readonly ProductRecord[] = [
  { id: 1, name: 'Беспроводные наушники', sku: 'PRD-001', category: 'Электроника', price: 24990, stock: 24 },
  { id: 2, name: 'Механическая клавиатура', sku: 'PRD-002', category: 'Аксессуары', price: 18990, stock: 5 },
  { id: 3, name: 'USB-C кабель', sku: 'PRD-003', category: 'Аксессуары', price: 2990, stock: 0 },
  { id: 4, name: 'Компьютерная мышь', sku: 'PRD-004', category: 'Периферия', price: 8990, stock: 18 },
  { id: 5, name: 'Внешний SSD 1 ТБ', sku: 'PRD-005', category: 'Накопители', price: 42990, stock: 3 },
];
