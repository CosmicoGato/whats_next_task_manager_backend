import { DateService } from "../../common/services/date.service.js";
import { generateToken } from "../helpers/index.js";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Token, User } from "../entities/index.js";

@Injectable()
export class TokenService {
    constructor(
        @InjectRepository(Token)
        private readonly tokenRepository: Repository<Token>,

        private readonly dateService: DateService,
    ) { }

    async create(user: User): Promise<Token> {
        const token = this.generateSixDigitToken();
        const expiresAt = this.dateService.addHours(new Date(), 1);
        const newToken = this.tokenRepository.create({ token, user, expiresAt });
        await this.tokenRepository.save(newToken);

        return newToken;
    }

    generateSixDigitToken() {
        return generateToken();
    }
}