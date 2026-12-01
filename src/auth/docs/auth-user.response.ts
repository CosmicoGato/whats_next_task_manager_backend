import { ApiProperty } from '@nestjs/swagger';

export class AuthUserResponse {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Administrator User' })
  name: string;

  @ApiProperty({ format: 'email', example: 'correo@correo.com' })
  email: string;

  @ApiProperty({ description: 'JWT (expira en 2h). Enviar como `Authorization: Bearer <token>`' })
  token: string;

  @ApiProperty({ example: false })
  isConfirmed: boolean;
}
