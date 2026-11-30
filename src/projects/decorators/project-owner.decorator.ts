import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ProjectOwnerGuard } from "../guards/project-owner.guard.js";

export function IsProjectOwner() {
    return applyDecorators(
        UseGuards(AuthGuard(), ProjectOwnerGuard)
    );
}