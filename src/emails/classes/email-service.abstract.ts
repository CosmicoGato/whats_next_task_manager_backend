import { RecoverPasswordEmailPayload, RegisterEmailPayload } from "../interfaces/index.js";

export abstract class EmailServiceAbstract {
    abstract sendRegisterEmail(payload: RegisterEmailPayload): void;
    abstract sendRecoverPasswordEmail(payload: RecoverPasswordEmailPayload): void;
}
