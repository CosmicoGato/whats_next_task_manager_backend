import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { IsOwnerGuard } from "../guards/is-owner.guard.js";

export function IsOwner() {
    return applyDecorators(
        UseGuards(AuthGuard(), IsOwnerGuard),
    );
}
