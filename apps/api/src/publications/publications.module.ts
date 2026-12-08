import { Controller, Get, Module } from '@nestjs/common';
import type { Publication } from '@floriandelahaye/shared';
import { PrismaService } from '../prisma/prisma.service.js';

@Controller('publications')
class PublicationsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list(): Promise<Publication[]> {
    return this.prisma.publication.findMany({ orderBy: { position: 'asc' }, omit: { position: true } });
  }
}

@Module({ controllers: [PublicationsController] })
export class PublicationsModule {}
