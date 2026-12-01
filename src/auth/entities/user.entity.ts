import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { type Project } from "../../projects/entities/project.entity.js";
import { type Token } from "./token.entity.js";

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
    @OneToOne('Token', (token: Token) => token.user) token: Token;

}