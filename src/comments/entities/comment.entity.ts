import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../auth/entities/index.js";
import { Task } from "../../tasks/entities/task.entity.js";

@Entity()
export class Comment {
    @PrimaryGeneratedColumn('uuid') id: string;

    @Column('text') comment: string;

    @CreateDateColumn() createdAt: Date;
    @UpdateDateColumn() updatedAt: Date;

    @ManyToOne('User', (user: User) => user.comments, { eager: true }) user: User;
    @ManyToOne('Task', (task: Task) => task.comments) task: Task;
}
