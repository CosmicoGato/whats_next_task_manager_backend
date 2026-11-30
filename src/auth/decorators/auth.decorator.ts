import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { UserGuard } from "../guards/user-role-guard.js";

export function IsAuthenticated() {
    return applyDecorators(
        UseGuards(AuthGuard(), UserGuard)
    );
}