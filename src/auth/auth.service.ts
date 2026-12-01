import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';

import { AuthEncryptationService, TokenService } from './services/index.js';
import { JwtPayload } from './interfaces/interfaces.js';
import { RegisterDto, LoginDto } from './dto/index.js';
import { ResendService } from '../emails/resend.service.js';
import { User } from './entities/index.js';
import { UserResource } from './resources/user.resource.js';
import { ConfirmUserDto } from './dto/confirm-user.dto.js';
import { DateService } from '../common/services/date.service.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly encryptationService: AuthEncryptationService,
    private readonly dateService: DateService,
    private readonly tokenService: TokenService,
    private readonly resendService: ResendService,
    private readonly jwtService: JwtService,
  ) { }

  async register(registerDto: RegisterDto) {
    const { password, ...userData } = registerDto;

    //VALIDATE EMAIL
    await this.validateEmail(registerDto.email);

    //CREATE USER
    const hashPassword = this.encryptationService.hashPassword(password);
    const user = this.userRepository.create({ ...userData, password: hashPassword });
    const dbUser = await this.userRepository.save(user);

    await this.sendRegisterToken(user);

    return UserResource.authUser(user, this.getJwtToken({ id: dbUser.id }));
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

  async confirmUser(user: User, confirmUserDto: ConfirmUserDto) {
    this.verifyUserConfirmation(user);

    await this.tokenService.validateToken(confirmUserDto.token, user.id);
    await this.userRepository.update(user.id, { isConfirmed: true, confirmedAt: this.dateService.currentDateTime() });
    return 'Usuario Confirmado Correctamente';
  }

  async validateEmail(email: string) {
    const user = await this.userRepository.findOneBy({ email });
    if (user) throw new BadRequestException(`Ya existe un usuario registrado con esa dirección de correo`);
  }

  async sendRegisterToken(user: User) {
    this.verifyUserConfirmation(user);

    const token = await this.tokenService.create(user);
    await this.resendService.sendRegisterEmail({ token: token.token, user });

  }

  private verifyUserConfirmation(user: User) {
    if (user.isConfirmed) throw new BadRequestException(`El usuario con email ${user.email} ya fue confirmado`);
  }

  private getJwtToken(payload: JwtPayload) {
    return this.jwtService.sign(payload);
  }
}
