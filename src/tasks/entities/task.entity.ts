import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { type Project } from "../../projects/entities/project.entity.js";

export enum TaskPriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high'
};

@Entity()
export class Task {
    @PrimaryGeneratedColumn('uuid') id: string;

    @Column('varchar', { length: 120 }) title: string;
    @Column('text') description: string;
    @Column('enum', { enum: TaskPriority, default: TaskPriority.LOW }) priority: TaskPriority;

    @CreateDateColumn() createdAt: Date;
    @UpdateDateColumn() updatedAt: Date;

    @ManyToOne('Project', (project: Project) => project.tasks) project: Project;
}
