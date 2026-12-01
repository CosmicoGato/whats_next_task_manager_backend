import { RegisterEmailPayload } from "../interfaces/index.js";

export abstract class EmailServiceAbstract {
    abstract sendRegisterEmail(payload: RegisterEmailPayload): void;
}