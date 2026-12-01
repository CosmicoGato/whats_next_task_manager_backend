import { EmailServiceAbstract } from "./classes/email-service.abstract.js";
import { Injectable, Logger } from '@nestjs/common';
import { RecoverPasswordEmailPayload, RegisterEmailPayload } from "./interfaces/index.js";
import { recoverPasswordTemplate, registerTemplate } from "./templates/index.js";
import { Resend } from 'resend';

@Injectable()
export class ResendService implements EmailServiceAbstract {
    private readonly logger = new Logger(ResendService.name);
    private resend: Resend;

    constructor() {
        this.resend = new Resend(process.env.RESEND_API_KEY);
    }

    async sendRegisterEmail(payload: RegisterEmailPayload): Promise<void> {
        const { subject, html, text } = registerTemplate({
            name: payload.user.name,
            token: payload.token,
            appName: process.env.APP_NAME || undefined,
        });

        const { error } = await this.resend.emails.send({
            from: 'onboarding@resend.dev',
            to: payload.user.email,
            subject,
            html,
            text,
        });

        if (error) this.logger.error(`Error enviando correo de registro a ${payload.user.email}: ${error.message}`);
    }

    async sendRecoverPasswordEmail(payload: RecoverPasswordEmailPayload): Promise<void> {
        const { subject, html, text } = recoverPasswordTemplate({
            name: payload.user.name,
            token: payload.token,
            frontendUrl: process.env.FRONTEND_URL ?? '',
            appName: process.env.APP_NAME || undefined,
        });

        const { error } = await this.resend.emails.send({
            from: 'onboarding@resend.dev',
            to: payload.user.email,
            subject,
            html,
            text,
        });

        if (error) this.logger.error(`Error enviando correo de recuperación de contraseña a ${payload.user.email}: ${error.message}`);
    }
}
