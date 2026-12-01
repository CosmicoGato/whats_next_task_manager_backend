import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';

import { AuthEncryptationService, TokenService } from './services/index.js';
import { JwtPayload } from './interfaces/interfaces.js';
import { RegisterDto, LoginDto } from './dto/index.js';
import { ResendService } from '../emails/resend.service.js';
import { TokenType, User } from './entities/index.js';
import { UserResource } from './resources/user.resource.js';
import { ConfirmUserDto } from './dto/confirm-user.dto.js';
import { DateService } from '../common/services/date.service.js';
import { RecoverPasswordDto } from './dto/recover-password.dto.js';
import { NewPasswordTokenDto } from './dto/new-password-token.dto.js';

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

  async getUserByEmail(email: string) {
    const user = await this.userRepository.findOneBy({ email: email, isActive: true });
    if (!user) throw new BadRequestException(`No existe un usuario relacionado con ese Email`);
    return user;
  }

  async confirmUser(user: User, confirmUserDto: ConfirmUserDto) {
    await this.tokenService.validateToken(confirmUserDto.token, user.id, TokenType.REGISTER_TOKEN);
    await this.userRepository.update(user.id, { isConfirmed: true, confirmedAt: this.dateService.currentDateTime() });
    return 'Usuario Confirmado Correctamente';
  }

  async recoverPassword(recoverPasswordDto: RecoverPasswordDto) {
    const user = await this.getUserByEmail(recoverPasswordDto.email);
    await this.tokenService.validateToken(recoverPasswordDto.token, user.id, TokenType.PASSWORD_TOKEN);
    user.password = this.encryptationService.hashPassword(recoverPasswordDto.password);

    await this.userRepository.save(user);
    return 'La contraseña fue reestablecida correctamente';
  }

  async validateEmail(email: string) {
    const user = await this.userRepository.findOneBy({ email });
    if (user) throw new BadRequestException(`Ya existe un usuario registrado con esa dirección de correo`);
  }

  async sendRegisterToken(user: User) {
    const token = await this.tokenService.create(user, TokenType.REGISTER_TOKEN);
    await this.resendService.sendRegisterEmail({ token: token.token, user });

  }

  async sendRecoverPasswordToken(newPasswordTokenDto: NewPasswordTokenDto) {
    const user = await this.getUserByEmail(newPasswordTokenDto.email);
    const token = await this.tokenService.create(user, TokenType.PASSWORD_TOKEN);
    await this.resendService.sendRecoverPasswordEmail({ token: token.token, user });
  }

  private getJwtToken(payload: JwtPayload) {
    return this.jwtService.sign(payload);
  }
}
