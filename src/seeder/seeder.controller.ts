import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { SeederService } from './seeder.service.js';
import { ApiBadRequest, ApiTextResponse, ApiUnauthorized } from '../common/docs/index.js';

@ApiTags('Seeder')
@Controller('seeder')
export class SeederController {
  constructor(private readonly seederService: SeederService) {}

  @Get()
  @ApiOperation({ summary: 'Reiniciar base de datos (solo dev)', description: 'Borra proyectos y usuarios y registra el usuario de SEEDER_NAME/SEEDER_EMAIL/SEEDER_PASSWORD.' })
  @ApiTextResponse(200, 'Seeder Executed Succesfully')
  @ApiBadRequest('APP_ENV o credenciales del seeder no configuradas')
  @ApiUnauthorized('APP_ENV distinto de dev')
  seeder(){
    return this.seederService.executeService();
  }
}
