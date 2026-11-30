import { Injectable } from '@nestjs/common';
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

  async findAll(queryProjectDto: QueryProjectDto) {
    const { limit, page } = queryProjectDto;

    const [data, total] = await this.projectRepository.findAndCount({
      take: limit,
      skip: (page - 1) * limit,
    });

    return paginate(data, total, limit, page);
  }

  findOne(id: number) {
    return `This action returns a #${id} project`;
  }

  update(id: number, updateProjectDto: UpdateProjectDto) {
    return `This action updates a #${id} project`;
  }

  remove(id: number) {
    return `This action removes a #${id} project`;
  }
}
