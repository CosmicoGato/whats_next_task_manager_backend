import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { type Project } from "../../projects/entities/project.entity.js";

@Entity()
export class Task {
    @PrimaryGeneratedColumn('uuid') id: string;

    @Column('varchar', { length: 120 }) title: string;
    @Column('text') description: string;

    @CreateDateColumn() createdAt: Date;
    @UpdateDateColumn() updatedAt: Date;

    @ManyToOne('Project', (project: Project) => project.tasks) project: Project;
}
