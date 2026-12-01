import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ApiBearerAuth } from "@nestjs/swagger";
import { UserGuard } from "../guards/user-role-guard.js";
import { ApiUnauthorized } from "../../common/docs/index.js";

export function IsAuthenticated() {
    return applyDecorators(
        UseGuards(AuthGuard(), UserGuard),
        ApiBearerAuth(),
        ApiUnauthorized('Token ausente/inválido, usuario inactivo o usuario no confirmado'),
    );
}
