import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { AppConfig } from '../config/app-config.service.js';
import { prismaSchemaOf } from '../config/env.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(config: AppConfig) {
    const url = config.get('DATABASE_URL');
    super({ adapter: new PrismaPg({ connectionString: url }, { schema: prismaSchemaOf(url) }) });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
