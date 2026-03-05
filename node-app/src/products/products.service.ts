import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginateQuery, Paginated, paginate } from 'nestjs-paginate';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async paginateProducts(query: PaginateQuery): Promise<Paginated<Product>> {
    return paginate(query, this.productRepo, {
      sortableColumns: ['name', 'price', 'createdAt'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['createdAt', 'DESC']],
      maxLimit: 50,
    });
  }

  async create(dto: CreateProductDto): Promise<Product> {
    const category = await this.categoryRepo.findOne({
      where: { id: dto.category_id.toString() as any },
    });

    if (!category) {
      throw new NotFoundException(
        `Category with id ${dto.category_id} not found`,
      );
    }

    const product = this.productRepo.create({
      name: dto.name,
      description: dto.description,
      price: dto.price,
      image: dto.image,
      categoryId: dto.category_id,
    });

    return this.productRepo.save(product);
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepo.findOne({
      where: { id },
      relations: ['category'],
    });

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  async update(id: number, dto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);

    if (dto.category_id !== undefined) {
      const category = await this.categoryRepo.findOne({
        where: { id: dto.category_id.toString() as any },
      });
      if (!category) {
        throw new NotFoundException(
          `Category with id ${dto.category_id} not found`,
        );
      }
      product.categoryId = dto.category_id;
    }

    Object.assign(product, {
      name: dto.name ?? product.name,
      description: dto.description ?? product.description,
      price: dto.price ?? product.price,
      image: dto.image ?? product.image,
    });

    return this.productRepo.save(product);
  }

  async remove(id: number): Promise<void> {
    const result = await this.productRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
  }
}
