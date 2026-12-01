import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { RegisterDto, LoginDto, ConfirmUserDto, RecoverPasswordDto, NewPasswordTokenDto } from './dto/index.js';
import { GetUser, IsAuthenticated, IsRegistered } from './decorators/index.js';
import { User } from './entities/user.entity.js';
import { AuthUserResponse } from './docs/index.js';
import { ApiBadRequest, ApiEmptyResponse, ApiTextResponse, ApiUnauthorized } from '../common/docs/index.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  @ApiOperation({ summary: 'Registrar usuario', description: 'Crea el usuario y envía por email un token de confirmación de 6 dígitos (expira en 1h).' })
  @ApiCreatedResponse({ type: AuthUserResponse })
  @ApiBadRequest('Body inválido o email ya registrado')
  create(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión' })
  @ApiCreatedResponse({ type: AuthUserResponse })
  @ApiBadRequest()
  @ApiUnauthorized('Usuario inexistente/inactivo o contraseña incorrecta')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('check-status')
  @IsAuthenticated()
  @ApiOperation({ summary: 'Validar sesión y renovar JWT', description: 'Requiere usuario confirmado.' })
  @ApiOkResponse({ type: AuthUserResponse })
  checkStatus(@GetUser() user: User) {
    return this.authService.checkStatus(user);
  }

  @Post('confirm-user')
  @IsRegistered()
  @ApiOperation({ summary: 'Confirmar cuenta', description: 'Valida el token de registro enviado por email.' })
  @ApiTextResponse(201, 'Usuario Confirmado Correctamente')
  @ApiBadRequest('Body inválido, token inválido/expirado o usuario ya confirmado')
  confirmUser(@Body() confirmUserDto: ConfirmUserDto, @GetUser() user: User) {
    return this.authService.confirmUser(user, confirmUserDto);
  }

  @Post('new-token')
  @IsRegistered()
  @ApiOperation({ summary: 'Reenviar token de confirmación', description: 'Genera un nuevo token de registro y lo envía por email.' })
  @ApiEmptyResponse(201, 'Token enviado (sin body)')
  @ApiBadRequest('Usuario ya confirmado')
  generateNewToken(@GetUser() user: User) {
    return this.authService.sendRegisterToken(user);
  }

  @Post('new-password-token')
  @ApiOperation({ summary: 'Solicitar token de recuperación de contraseña', description: 'Envía por email un token de 6 dígitos (expira en 1h).' })
  @ApiEmptyResponse(201, 'Token enviado (sin body)')
  @ApiBadRequest('Body inválido o no existe un usuario activo con ese email')
  generateNewPasswordToken(@Body() newPasswordTokenDto: NewPasswordTokenDto) {
    return this.authService.sendRecoverPasswordToken(newPasswordTokenDto);
  }

  @Post('recover-password')
  @ApiOperation({ summary: 'Restablecer contraseña con token' })
  @ApiTextResponse(201, 'La contraseña fue reestablecida correctamente')
  @ApiBadRequest('Body inválido, usuario inexistente o token inválido/expirado')
  recoverPassword(@Body() recoverPasswordDto: RecoverPasswordDto) {
    return this.authService.recoverPassword(recoverPasswordDto);
  }
}
