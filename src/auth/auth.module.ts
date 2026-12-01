import { AuthController } from './auth.controller.js';
import { AuthEncryptationService } from './services/auth-encryptation.service.js';
import { AuthService } from './auth.service.js';
import { CommonModule } from '../common/common.module.js';
import { EmailsModule } from '../emails/emails.module.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategies/jwt-strategy.js';
import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity.js';
import { Token } from './entities/token.entity.js';
import { TokenService } from './services/index.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService, AuthEncryptationService, JwtStrategy, TokenService],
  imports: [
    TypeOrmModule.forFeature([User, Token]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      useFactory: () => {
        return {
          secret: process.env.JWT_SECRET,
          signOptions: {
            expiresIn: '2h'
          }
        }
      }
    }),

    CommonModule,
    EmailsModule
  ],

  exports: [TypeOrmModule, PassportModule, JwtModule, JwtStrategy, AuthService]
})
export class AuthModule { }
