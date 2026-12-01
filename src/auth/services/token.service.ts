import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Token, User } from "../entities/index.js";
import { Repository } from "typeorm";
import { generateToken } from "../helpers/index.js";

@Injectable()
export class TokenService {
    constructor(
        @InjectRepository(Token)
        private readonly tokenRepository: Repository<Token>,
    ) { }

    async create(user: User): Promise<Token> {
        const token = this.generateSixDigitToken();
        const newToken = this.tokenRepository.create({ token, user });
        await this.tokenRepository.save(newToken);

        return newToken;
    }

    generateSixDigitToken() {
        return generateToken();
    }
}