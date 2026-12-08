import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppConfig } from '../config/app-config.service.js';
import { validateEnv } from '../config/env.js';
import { MailService } from '../mail/mail.service.js';
import { PrismaService } from './prisma.service.js';

/** Services transverses : configuration, base de données, e-mails. */
@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      // Un seul .env à la racine du monorepo ; en conteneur, les variables viennent d'env_file.
      envFilePath: ['../../.env', '.env'],
      validate: validateEnv,
    }),
  ],
  providers: [AppConfig, PrismaService, MailService],
  exports: [AppConfig, PrismaService, MailService],
})
export class CoreModule {}
