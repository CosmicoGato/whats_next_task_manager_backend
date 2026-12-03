import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { type Project } from "../../projects/entities/project.entity.js";
import { Comment } from "../../comments/entities/comment.entity.js";

export enum TaskPriority { LOW = 'low', MEDIUM = 'medium', HIGH = 'high' };
export enum TaskStatus { PENDING = 'pending', IN_PROGRESS = 'in_progress', FINISHED = 'finished' };

@Entity()
export class Task {
    @PrimaryGeneratedColumn('uuid') id: string;

    @Column('varchar', { length: 120 }) title: string;
    @Column('text') description: string;
    @Column('enum', { enum: TaskPriority, default: TaskPriority.LOW }) priority: TaskPriority;
    @Column('enum', { enum: TaskStatus, default: TaskStatus.PENDING }) status: TaskStatus;

    @CreateDateColumn() createdAt: Date;
    @UpdateDateColumn() updatedAt: Date;

    @ManyToOne('Project', (project: Project) => project.tasks) @JoinColumn({name: 'project_id'}) project: Project;
    @OneToMany('Comment', (comment: Comment) => comment.task) comments: Comment[];
}
