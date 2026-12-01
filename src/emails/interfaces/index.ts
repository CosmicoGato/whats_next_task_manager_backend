import { User } from "../../auth/entities/user.entity.js";

export interface RegisterEmailPayload {
    token: string;
    user: User;
}

export interface RecoverPasswordEmailPayload {
    token: string;
    user: User;
}
