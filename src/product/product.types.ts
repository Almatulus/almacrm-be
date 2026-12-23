export const PRODUCT_STATUSES = ['in_stock', 'low_stock', 'out_of_stock'] as const;

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

/** Товар в том виде, в котором API его отдаёт клиенту. */
export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  /** Цена в тенге, целое число. */
  price: number;
  stock: number;
  /** Не хранится: вычисляется из stock. */
  status: ProductStatus;
}

/** Товар в том виде, в котором он хранится (без вычисляемых полей). */
export type ProductRecord = Omit<Product, 'status'>;
