import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paginate, Paginated, PaginateQuery, paginate } from 'nestjs-paginate';
import { Category } from './entities/category.entity';
import { Product } from '../products/entities/product.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async paginateCategories(query: PaginateQuery): Promise<Paginated<Category>> {
    return paginate(query, this.categoryRepo, {
      sortableColumns: ['name', 'createdAt'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['createdAt', 'DESC']],
      maxLimit: 50,
      relations: ['products'],
    });
  }

  async create(dto: CreateCategoryDto): Promise<Category> {
    const entity = this.categoryRepo.create(dto);
    return this.categoryRepo.save(entity);
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepo.findOne({
      where: { id },
      relations: ['products'],
    });

    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }

    return category;
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, dto);
    return this.categoryRepo.save(category);
  }

  async remove(id: string): Promise<void> {
    const result = await this.categoryRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
  }

  async paginateProductsByCategory(
    categoryId: string,
    query: PaginateQuery,
  ): Promise<Paginated<Product>> {
    await this.findOne(categoryId);

    const qb = this.productRepo.createQueryBuilder('product');
    qb.where('product.categoryId = :categoryId', { categoryId });

    return paginate(query, qb, {
      sortableColumns: ['name', 'price', 'createdAt'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['createdAt', 'DESC']],
      maxLimit: 50,
    });
  }
}
