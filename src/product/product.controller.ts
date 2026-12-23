import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { ProductService } from './product.service.js';
import {
  createProductSchema,
  productIdSchema,
  productQuerySchema,
  updateProductSchema,
  type CreateProduct,
  type ProductQuery,
  type UpdateProduct,
} from './product.schemas.js';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  findAll(@Query({ schema: productQuerySchema }) query: ProductQuery) {
    return this.productService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', { schema: productIdSchema }) id: number) {
    return this.productService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createProductSchema }) body: CreateProduct) {
    return this.productService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', { schema: productIdSchema }) id: number,
    @Body({ schema: updateProductSchema }) body: UpdateProduct,
  ) {
    return this.productService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', { schema: productIdSchema }) id: number) {
    this.productService.remove(id);
  }
}
