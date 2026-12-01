import { DateService } from "../../common/services/date.service.js";
import { generateToken } from "../helpers/index.js";
import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Token, TokenType, User } from "../entities/index.js";

@Injectable()
export class TokenService {
    constructor(
        @InjectRepository(Token)
        private readonly tokenRepository: Repository<Token>,

        private readonly dateService: DateService,
    ) { }

    async create(user: User, tokenType: TokenType) {
        const token = this.generateSixDigitToken();
        const expiresAt = this.dateService.addHours(new Date(), 1);
        const newToken = this.tokenRepository.create({ token, user, expiresAt, type: tokenType });
        await this.tokenRepository.save(newToken);

        return newToken;
    }

    async validateToken(token: string, userId: User['id'], tokenType: TokenType) {
        const tokenExists = await this.tokenRepository.findOne({
            where: { token, user: { id: userId }, type: tokenType }
        });

        if (!tokenExists) throw new BadRequestException('Token Invalido, vuelve generar otro he intenta de nuevo');

        const isExpired = this.dateService.isAfter(new Date(), tokenExists.expiresAt);
        if (isExpired) throw new BadRequestException('Token Invalido, vuelve generar otro he intenta de nuevo');

        await this.remove(tokenExists.id);
    }

    async remove(id: string) {
        await this.tokenRepository.delete(id);
    }

    generateSixDigitToken() {
        return generateToken();
    }
}