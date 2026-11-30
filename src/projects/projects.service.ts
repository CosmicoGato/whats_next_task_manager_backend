import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate } from '../common/helpers/helpers.js';

import { Project } from './entities/project.entity.js';
import { User } from '../auth/entities/user.entity.js';

import { Repository } from 'typeorm';
import { UpdateProjectDto, QueryProjectDto, CreateProjectDto } from './dto/index.js';

@Injectable()
export class ProjectsService {

  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>
  ) { }

  async create(createProjectDto: CreateProjectDto, user: User) {
    const newProject = this.projectRepository.create({ ...createProjectDto, owner: user });
    await this.projectRepository.save(newProject);
    return newProject;
  }

  async findAll(queryProjectDto: QueryProjectDto, user: User) {
    const { limit, page } = queryProjectDto;

    const [data, total] = await this.projectRepository.findAndCount({
      take: limit,
      skip: (page - 1) * limit,
      where: { owner: { id: user.id } }
    });

    return paginate(data, total, limit, page);
  }

  async findOne(id: string, user: User) {
    const project = await this.projectRepository.findOneBy({ id });
    if (!project) throw new NotFoundException(`El proyecto con ID ${id} no existe`);
    if (user.id != project.owner.id) throw new UnauthorizedException();

    return project;
  }

  async update(id: string, updateProjectDto: UpdateProjectDto, user: User) {
    await this.findOne(id, user);
    const project = await this.projectRepository.update(id, updateProjectDto);
    return project;
  }

  async remove(id: string, user: User) {
    await this.findOne(id, user);
    await this.projectRepository.delete(id);
    
    return `Proyecto Eliminado Correctamente`;
  }
}
