import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { type Project } from "../../projects/entities/project.entity.js";
import { type Token } from "./token.entity.js";
import { type Comment } from "../../comments/entities/comment.entity.js";

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid') id: string;

    @Column('text') name: string;
    @Column('text', { unique: true }) email: string;
    @Column('text') password: string;
    @Column('boolean', { default: true }) isActive: boolean;
    @Column('boolean', { default: false }) isConfirmed: boolean;
    @Column('timestamp', {  nullable: true }) confirmedAt: Date;

    @OneToMany('Project', (project: Project) => project.owner) projects: Project[];
    @OneToMany('Comment', (comment: Comment) => comment.user) comments: Comment[];
    @OneToOne('Token', (token: Token) => token.user) token: Token;

}