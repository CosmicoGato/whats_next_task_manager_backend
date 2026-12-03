import { BadRequestException, CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { User } from '../../auth/entities/index.js';
import { validateUUID } from '../../common/helpers/helpers.js';
import { CommentsService } from '../comments.service.js';

@Injectable()
export class IsOwnerGuard implements CanActivate {
    constructor(
        private readonly commentService: CommentsService,
        private readonly reflector: Reflector
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();
        const { id } = req.params;
        const commentId = await validateUUID(id);
        const comment = await this.commentService.findOne(commentId!);

        const user = req.user as User;
        if (!user) throw new BadRequestException('Usuario no encontrado');
        if(comment.createrId != user.id) throw new BadRequestException("No autorizado");

        return true;
    }
}
