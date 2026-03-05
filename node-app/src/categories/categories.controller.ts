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
import type { PaginateQuery, Paginated } from 'nestjs-paginate'; // Add 'type'
import type { CreateCategoryDto } from './dto/create-category.dto'; // Add 'type'
import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';
import { Product } from '../products/entities/product.entity';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  async findAll(
    @Paginate() query: PaginateQuery,
  ): Promise<Paginated<Category>> {
    return this.categoriesService.paginateCategories(query);
  }

  @Post()
  async create(@Body() dto: CreateCategoryDto): Promise<Category> {
    return this.categoriesService.create(dto);
  }

  @Get(':categoryId')
  async findOne(@Param('categoryId') categoryId: string): Promise<Category> {
    return this.categoriesService.findOne(categoryId);
  }

  @Put(':categoryId')
  async update(
    @Param('categoryId') categoryId: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<Category> {
    return this.categoriesService.update(categoryId, dto);
  }

  @Delete(':categoryId')
  async remove(@Param('categoryId') categoryId: string): Promise<void> {
    return this.categoriesService.remove(categoryId);
  }

  @Get(':categoryId/products')
  async findProductsByCategory(
    @Param('categoryId') categoryId: string,
    @Paginate() query: PaginateQuery,
  ): Promise<Paginated<Product>> {
    return this.categoriesService.paginateProductsByCategory(categoryId, query);
  }
}
