import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';

import { AuthEncryptationService } from './services/auth-encryptation.service.js';
import { DatabaseHelpers } from '../common/providers/database-helpers.js';
import { JwtPayload } from './interfaces/interfaces.js';
import { RegisterDto, LoginDto } from './dto/index.js';
import { ResendService } from '../emails/resend.service.js';
import { Token, User } from './entities/index.js';
import { UserResource } from './resources/user.resource.js';
import { generateToken } from './helpers/index.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Token)
    private readonly tokenRepository: Repository<Token>,

    private readonly encryptationService: AuthEncryptationService,
    private readonly resendService: ResendService,
    private readonly jwtService: JwtService,
    private readonly databaseHelpers: DatabaseHelpers
  ) { }

  async register(registerDto: RegisterDto) {
    try {
      const { password, ...userData } = registerDto;

      //CREATE USER
      const hashPassword = this.encryptationService.hashPassword(password);
      const user = this.userRepository.create({ ...userData, password: hashPassword });
      const dbUser = await this.userRepository.save(user);

      //CREATE TOKEN
      const token = generateToken();
      const newToken = this.tokenRepository.create({ token, user });
      await this.tokenRepository.save(newToken);

      //ENVIAR CORREO
      await this.resendService.sendRegisterEmail({ token, user });


      return UserResource.authUser(user, this.getJwtToken({ id: dbUser.id }));
    } catch (error) {
      this.databaseHelpers.handleExeptions(error);
    }
  }

  async login(loginDto: LoginDto) {
    const { password, email } = loginDto;
    const user = await this.userRepository.findOne({ where: { email, isActive: true } });

    if (!user) throw new UnauthorizedException("The user is not active, please comunicate with the administrator");
    this.encryptationService.checkPassword(user.password, password);
   
    return UserResource.authUser(user, this.getJwtToken({ id: user.id }));
  }

  async checkStatus(user: User) {
    return UserResource.authUser(user, this.getJwtToken({ id: user.id }));
  }

  private getJwtToken(payload: JwtPayload) {
    return this.jwtService.sign(payload);
  }
}
