import { z } from 'zod';
import { PRODUCT_STATUSES } from './product.types.js';

export const productIdSchema = z.coerce.number().int().positive();

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(200),
  sku: z.string().trim().min(1).max(50),
  category: z.string().trim().min(1).max(100),
  price: z.number().int().min(0),
  stock: z.number().int().min(0),
});

export const updateProductSchema = createProductSchema.partial();

export const productQuerySchema = z.object({
  search: z.string().trim().optional(),
  status: z.enum(PRODUCT_STATUSES).optional(),
});

export type CreateProduct = z.infer<typeof createProductSchema>;
export type UpdateProduct = z.infer<typeof updateProductSchema>;
export type ProductQuery = z.infer<typeof productQuerySchema>;
