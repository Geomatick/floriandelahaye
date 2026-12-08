import { Injectable, Logger } from '@nestjs/common';
import nodemailer, { type Transporter } from 'nodemailer';
import { AppConfig } from '../config/app-config.service.js';

/** Envoi d'e-mails par SMTP. Sans SMTP_HOST, l'envoi est désactivé (retourne false). */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter | null;

  constructor(private readonly config: AppConfig) {
    const host = config.get('SMTP_HOST');
    const user = config.get('SMTP_USER');
    this.transporter = host
      ? nodemailer.createTransport({
          host,
          port: config.get('SMTP_PORT'),
          secure: config.get('SMTP_PORT') === 465,
          auth: user ? { user, pass: config.get('SMTP_PASS') } : undefined,
        })
      : null;
  }

  async send(mail: { to: string; subject: string; text: string; replyTo?: string }): Promise<boolean> {
    if (!this.transporter) return false;
    try {
      await this.transporter.sendMail({ from: this.config.get('MAIL_FROM'), ...mail });
      return true;
    } catch (err) {
      this.logger.error(`Échec d'envoi de l'e-mail : ${(err as Error).message}`);
      return false;
    }
  }
}
