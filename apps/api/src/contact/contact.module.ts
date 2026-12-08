import { Body, Controller, HttpCode, Module, Post, Req } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { contactInputSchema, type ContactInput } from '@floriandelahaye/shared';
import type { Request } from 'express';
import { ZodPipe } from '../common/zod.pipe.js';
import { AppConfig } from '../config/app-config.service.js';
import { MailService } from '../mail/mail.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Controller('contact')
class ContactController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mail: MailService,
    private readonly config: AppConfig,
  ) {}

  /** 5 messages par heure et par IP. */
  @Throttle({ default: { limit: 5, ttl: 3_600_000 } })
  @Post()
  @HttpCode(201)
  async send(@Body(new ZodPipe(contactInputSchema)) input: ContactInput, @Req() req: Request) {
    const ok = { message: 'Merci, votre message a bien été envoyé.' };
    // Champ piège rempli : robot. On répond comme si tout allait bien.
    if (input.website) return ok;

    const saved = await this.prisma.contactMessage.create({
      data: {
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
        ip: req.ip ?? null,
        userAgent: req.get('user-agent')?.slice(0, 300) ?? null,
      },
    });

    const mailed = await this.mail.send({
      to: this.config.get('CONTACT_EMAIL'),
      replyTo: input.email,
      subject: `[floriandelahaye.com] ${input.subject}`,
      text: `De : ${input.name} <${input.email}>\n\n${input.message}`,
    });
    if (mailed) await this.prisma.contactMessage.update({ where: { id: saved.id }, data: { mailed: true } });
    return ok;
  }
}

@Module({ controllers: [ContactController] })
export class ContactModule {}
