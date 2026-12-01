import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { RegisteredGuard } from "../guards/registered.guard.js";

export function IsRegistered() {
    return applyDecorators(
        UseGuards(AuthGuard(), RegisteredGuard)
    );
}