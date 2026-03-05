import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { Category } from '../entities/category.entity';

@Injectable()
export class CategorySeeder implements Seeder {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async seed(): Promise<any> {
    const count = await this.categoryRepo.count();
    if (count > 0) {
      return;
    }

    const categories = this.categoryRepo.create([
      {
        name: 'Електроніка',
        description: 'Девайси та гаджети',
        image:
          'https://images.pexels.com/photos/29460499/pexels-photo-29460499.jpeg',
      },
      {
        name: 'Книжки',
        description: 'Різні книжки',
        image:
          'https://images.pexels.com/photos/18092941/pexels-photo-18092941.jpeg',
      },
      {
        name: 'Одяг',
        description: 'Жіночий та мужський одяг',
        image:
          'https://images.pexels.com/photos/14686151/pexels-photo-14686151.jpeg',
      },
    ]);

    await this.categoryRepo.save(categories);
  }

  async drop(): Promise<any> {
    await this.categoryRepo.clear();
  }
}
