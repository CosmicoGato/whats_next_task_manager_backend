import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate } from '../common/helpers/helpers.js';

import { Project } from './entities/project.entity.js';
import { User } from '../auth/entities/user.entity.js';

import { Repository } from 'typeorm';
import { UpdateProjectDto, QueryProjectDto, CreateProjectDto } from './dto/index.js';
import { CreateTaskDto } from '../tasks/dto/create-task.dto.js';
import { Task } from '../tasks/entities/task.entity.js';

@Injectable()
export class ProjectsService {

  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,

    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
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

  async findOne(id: string) {
    const project = await this.projectRepository.findOneBy({ id });
    if (!project) throw new NotFoundException(`El proyecto con ID ${id} no existe`);

    return project;
  }

  async update(id: string, updateProjectDto: UpdateProjectDto) {
    const project = await this.projectRepository.update(id, updateProjectDto);
    return project;
  }

  async remove(id: string) {
    await this.projectRepository.delete(id);
    return `Proyecto Eliminado Correctamente`;
  }

  async addTaskToProject(createTaskDto: CreateTaskDto, project: Project) {
    const task = this.taskRepository.create({ project, ...createTaskDto });
    await this.taskRepository.save(task);
    return createTaskDto;
  }

  async getProjectTasks(project: Project) {
    const tasks = await this.taskRepository.query(`
          SELECT
          JSON_BUILD_OBJECT(
            'pending', COALESCE(
              JSON_AGG(task) FILTER (WHERE status = 'pending'),
              '[]'::json
            ),
            'in_progress', COALESCE(
              JSON_AGG(task) FILTER (WHERE status = 'in_progress'),
              '[]'::json
            ),
            'finished', COALESCE(
              JSON_AGG(task) FILTER (WHERE status = 'finished'),
              '[]'::json
            )
          ) AS tasks
        FROM task
        WHERE project_id = $1
            `, [project.id]
    );
    return tasks[0].tasks;
  }
}
