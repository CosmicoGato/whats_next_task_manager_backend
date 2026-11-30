import { AuthService } from '../auth/auth.service.js';
import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from '../projects/entities/project.entity.js';
import { Repository } from 'typeorm';
import { User } from '../auth/entities/user.entity.js';

@Injectable()
export class SeederService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        @InjectRepository(Project)
        private readonly projectRepository: Repository<Project>,

        private readonly authService: AuthService

    ) { }

    async executeService() {
        const env = process.env.APP_ENV;
        if(!env) throw new BadRequestException("Asegurese de establecer el entorno del proyecto");
        if(env != 'dev') throw new UnauthorizedException("No se puede ejecutar el seeder en un entorno que no sea de desarrollo");

        await this.clearDatabase();
        await this.createInitialUser();

        return 'Seeder Executed Succesfully'
    }

    private async createInitialUser() {
        const password = process.env.SEEDER_PASSWORD;
        const username = process.env.SEEDER_NAME;
        const email = process.env.SEEDER_EMAIL;
        if (!password || !username || !email) throw new BadRequestException("Asegurese de establecer las credenciales del Seeder User");

        const user = await this.authService.register({ password, name: username, email });

        return user;
    }

    private async clearDatabase() {
        const usersQueryBuilder = this.userRepository.createQueryBuilder();
        const projectsQueryBuilder = this.projectRepository.createQueryBuilder();

        await usersQueryBuilder.delete().execute();
        await projectsQueryBuilder.delete().execute();
    }
}
