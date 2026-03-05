import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Paginate } from 'nestjs-paginate';
import type { PaginateQuery } from 'nestjs-paginate';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}
  @Get()
  async findAll(@Paginate() query: PaginateQuery): Promise<{
    items: Product[];
    meta: any;
  }> {
    const paginated = await this.productsService.paginateProducts(query);

    return {
      items: paginated.data,
      meta: paginated.meta,
    };
  }
  @Post()
  async create(@Body() dto: CreateProductDto): Promise<Product> {
    return this.productsService.create(dto);
  }
  @Get(':productId')
  async findOne(@Param('productId') productId: string): Promise<Product> {
    return this.productsService.findOne(+productId);
  }
  @Put(':productId')
  async update(
    @Param('productId') productId: string,
    @Body() dto: UpdateProductDto,
  ): Promise<Product> {
    return this.productsService.update(+productId, dto);
  }
  @Delete(':productId')
  async remove(@Param('productId') productId: string): Promise<void> {
    return this.productsService.remove(+productId);
  }
}
