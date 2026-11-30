import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { type Project } from "../../projects/entities/project.entity.js";

@Entity()
export class User {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text')
    name: string;

    @Column('text', {
        unique: true
    })
    email: string;

    @Column('text')
    password: string;

    @Column('boolean',
        { default: true }
    )
    isActive: boolean;

    @Column('text',
        { array: true, default: ['user'] }
    )
    roles: string[];

    @OneToMany('Project', (project: Project) => project.owner) projects: Project[]
}