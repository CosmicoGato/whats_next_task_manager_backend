import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto, LoginDto } from './dto/index.js';
import { GetUser, IsAuthenticated, IsRegistered } from './decorators/index.js';
import { User } from './entities/user.entity.js';
import { ConfirmUserDto } from './dto/confirm-user.dto.js';
import { RecoverPasswordDto } from './dto/recover-password.dto.js';
import { NewPasswordTokenDto } from './dto/new-password-token.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  create(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('check-status')
  @IsAuthenticated()
  checkStatus(@GetUser() user: User) {
    return this.authService.checkStatus(user);
  }

  @Post('confirm-user')
  @IsRegistered()
  confirmUser(@Body() confirmUserDto: ConfirmUserDto, @GetUser() user: User) {
    return this.authService.confirmUser(user, confirmUserDto);
  }

  @Post('new-token')
  @IsRegistered()
  generateNewToken(@GetUser() user: User) {
    return this.authService.sendRegisterToken(user);
  }

  @Post('new-password-token')
  generateNewPasswordToken(@Body() newPasswordTokenDto: NewPasswordTokenDto) {
    return this.authService.sendRecoverPasswordToken(newPasswordTokenDto);
  }

  @Post('recover-password')
  recoverPassword(@Body() recoverPasswordDto: RecoverPasswordDto) {
    return this.authService.recoverPassword(recoverPasswordDto);
  }
}
