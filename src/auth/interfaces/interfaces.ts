export interface AuthUserInterface {
    id: string;
    name: string;
    email: string;
    token: string;
    isConfirmed: boolean;
}

export interface JwtPayload {
    id: string;
}
