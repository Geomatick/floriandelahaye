import { Controller, Get, Injectable, Module, NotFoundException } from '@nestjs/common';
import type { Cv } from '@floriandelahaye/shared';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CvService {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<Cv> {
    const byPosition = { orderBy: { position: 'asc' as const }, omit: { position: true } };
    const [profile, experiences, education, skills, languages, extras] = await Promise.all([
      this.prisma.profile.findUnique({ where: { id: 1 }, omit: { id: true } }),
      this.prisma.experience.findMany(byPosition),
      this.prisma.education.findMany(byPosition),
      this.prisma.skillGroup.findMany(byPosition),
      this.prisma.language.findMany(byPosition),
      this.prisma.cvExtra.findMany(byPosition),
    ]);
    if (!profile) throw new NotFoundException('CV non initialisé (lancer le seed).');
    return { profile, experiences, education, skills, languages, extras };
  }
}

@Controller('cv')
class CvController {
  constructor(private readonly cv: CvService) {}

  @Get()
  get() {
    return this.cv.get();
  }
}

@Module({ controllers: [CvController], providers: [CvService] })
export class CvModule {}
