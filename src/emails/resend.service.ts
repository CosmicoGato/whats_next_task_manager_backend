import { Resend } from 'resend';
import { EmailServiceAbstract } from "./classes/email-service.abstract.js";
import { Injectable } from '@nestjs/common';
import { RegisterEmailPayload } from "./interfaces/index.js";

@Injectable()
export class ResendService implements EmailServiceAbstract {
    private apiKey: string;

    constructor() {
        this.apiKey = process.env.RESEND_API_KEY!;
    }

    sendRegisterEmail(payload: RegisterEmailPayload): void {
        const resend = new Resend(this.apiKey);

        resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'robertsantizo76@gmail.com',
            subject: 'Hello World',
            html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
        });
    }
}