import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { User } from '../../auth/entities/user.entity.js';
import { ProjectsService } from '../projects.service.js';
import { validateUUID } from '../../common/helpers/helpers.js';

@Injectable()
export class ProjectOwnerGuard implements CanActivate {
    constructor(
        private readonly projectService: ProjectsService,
        private readonly reflector: Reflector
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();
        const { id } = req.params;
        const projectId = await validateUUID(id);

        const user = req.user as User;
        const project = await this.projectService.findOne(projectId!);

        if (!user) throw new BadRequestException('User not found');
        if(project.owner.id != user.id) throw new UnauthorizedException("");
        
        req.project = project
    
        return true;
    }
}
