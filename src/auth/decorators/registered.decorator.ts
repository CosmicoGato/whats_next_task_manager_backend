import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ApiBearerAuth } from "@nestjs/swagger";
import { RegisteredGuard } from "../guards/registered.guard.js";
import { ApiUnauthorized } from "../../common/docs/index.js";

export function IsRegistered() {
    return applyDecorators(
        UseGuards(AuthGuard(), RegisteredGuard),
        ApiBearerAuth(),
        ApiUnauthorized(),
    );
}
