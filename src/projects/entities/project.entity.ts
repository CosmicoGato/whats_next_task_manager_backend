import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../auth/entities/user.entity.js";
import { type Task } from "../../tasks/entities/task.entity.js";

@Entity()
export class Project {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text') name: string;
    @Column('text') description: string;
    @CreateDateColumn() createdAt: Date;
    @UpdateDateColumn() updatedAt: Date;

    @ManyToOne('User', (user: User) => user.projects, { eager: true }) owner: User;
    @OneToMany('Task', (task: Task) => task.project) tasks: Task[]; 
}
