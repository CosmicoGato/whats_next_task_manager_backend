import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ApiBearerAuth, ApiParam } from "@nestjs/swagger";
import { ProjectOwnerGuard } from "../guards/project-owner.guard.js";
import { ApiBadRequest, ApiNotFound, ApiUnauthorized } from "../../common/docs/index.js";

export function IsProjectOwner() {
    return applyDecorators(
        UseGuards(AuthGuard(), ProjectOwnerGuard),
        ApiBearerAuth(),
        ApiParam({ name: 'id', format: 'uuid', description: 'ID del proyecto' }),
        ApiUnauthorized('Token ausente/inválido, usuario inactivo o el usuario no es dueño del proyecto'),
        ApiNotFound('El proyecto no existe'),
        ApiBadRequest('ID no es un UUID válido o body inválido'),
    );
}
