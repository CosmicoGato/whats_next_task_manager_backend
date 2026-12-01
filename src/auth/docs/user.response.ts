import { ApiProperty } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Administrator User' })
  name: string;

  @ApiProperty({ format: 'email', example: 'correo@correo.com' })
  email: string;

  @ApiProperty({ description: 'Hash bcrypt de la contraseña' })
  password: string;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({ example: true })
  isConfirmed: boolean;

  @ApiProperty({ type: String, format: 'date-time', nullable: true })
  confirmedAt: Date | null;
}
