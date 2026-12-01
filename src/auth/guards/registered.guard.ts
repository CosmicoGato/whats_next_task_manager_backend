import { BadRequestException, CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { User } from '../entities/user.entity.js';

@Injectable()
export class RegisteredGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector
    ) { }

    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const req = context.switchToHttp().getRequest();
        const user = req.user as User;

        if (!user) throw new BadRequestException('Usuario no encontrado');
        if (user.isConfirmed) throw new BadRequestException('El usuario ya fue confirmado');

        return true;
    }
}
