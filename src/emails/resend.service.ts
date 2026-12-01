import { EmailServiceAbstract } from "./classes/email-service.abstract.js";
import { Injectable } from '@nestjs/common';
import { RegisterEmailPayload } from "./interfaces/index.js";
import { Resend } from 'resend';

@Injectable()
export class ResendService implements EmailServiceAbstract {
    private resend: Resend;

    constructor() {
        this.resend = new Resend(process.env.RESEND_API_KEY);
    }

    sendRegisterEmail(payload: RegisterEmailPayload): void {
        this.resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'robertsantizo76@gmail.com',
            subject: 'Hello World',
            html: `<p>Congrats on sending your <strong>${payload.token}</strong>!</p>`
        });
    }
}