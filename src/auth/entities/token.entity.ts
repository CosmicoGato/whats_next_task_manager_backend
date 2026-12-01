import { Column, CreateDateColumn, Entity, Index, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity.js";

export enum TokenType {
    REGISTER_TOKEN = 'register',
    PASSWORD_TOKEN = 'password'
}

@Entity()
@Index(['token', 'user'])
export class Token {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 6 }) token: string;
    @Column({ type: 'enum', enum: TokenType }) type: TokenType;
    @OneToOne('User', (user: User) => user.token) @JoinColumn() user: User;
    @CreateDateColumn() createdAt: Date;
    @CreateDateColumn() expiresAt: Date;
}