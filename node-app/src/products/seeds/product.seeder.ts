import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { Category } from '../../categories/entities/category.entity';

@Injectable()
export class ProductSeeder implements Seeder {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async seed(): Promise<any> {
    const count = await this.productRepo.count();
    if (count > 0) {
      return;
    }

    const categories = await this.categoryRepo.find();
    if (categories.length === 0) {
      return;
    }

    const electronics = categories.find((c) => c.name === 'Electronics');
    const books = categories.find((c) => c.name === 'Books');

    const products: Partial<Product>[] = [];

    if (electronics) {
      products.push(
        {
          name: 'Смартфон',
          description: 'Сучасний смартфон з великим діспеєм',
          price: 699.99,
          image:
            'https://images.pexels.com/photos/31915114/pexels-photo-31915114.jpeg',
          categoryId: (electronics as any).id,
        },
        {
          name: 'Ноутбук',
          description: 'Потужний ноутбук для праці та ігр',
          price: 1299.99,
          image:
            'https://images.pexels.com/photos/11833896/pexels-photo-11833896.jpeg',
          categoryId: (electronics as any).id,
        },
      );
    }

    if (books) {
      products.push({
        name: 'Книга "Чистий Код"',
        description: 'Книга про написання чистого коду',
        price: 39.99,
        image: 'https://content.rozetka.com.ua/goods/images/big/619014859.jpg',
        categoryId: (books as any).id,
      });
    }

    const entities = this.productRepo.create(products);
    await this.productRepo.save(entities);
  }

  async drop(): Promise<any> {
    await this.productRepo.clear();
  }
}
