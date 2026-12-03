import { ApiBadRequest, ApiNotFound, ApiTextResponse } from '../common/docs/index.js';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CommentResponse } from './docs/index.js';
import { CommentsService } from './comments.service.js';
import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { CreateCommentDto, UpdateCommentDto } from './dto/index.js';
import { GetUser } from '../auth/decorators/get-user.decorator.js';
import { IsAuthenticated } from '../auth/decorators/auth.decorator.js';
import { User } from '../auth/entities/index.js';
import { IsOwner } from './decorators/is-owner.decorator.js';

@ApiTags('Comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @IsAuthenticated()
  @ApiOperation({ summary: 'Crear comentario', description: 'Crea un comentario en la tarea indicada, con el usuario autenticado como autor.' })
  @ApiCreatedResponse({ type: CommentResponse })
  @ApiBadRequest()
  @ApiNotFound('La tarea no existe')
  create(@Body() createCommentDto: CreateCommentDto, @GetUser() user: User) {
    return this.commentsService.create(createCommentDto, user);
  }

  @Get(':id')
  @IsAuthenticated()
  @ApiOperation({ summary: 'Obtener comentario' })
  @ApiParam({ name: 'id', format: 'uuid', description: 'ID del comentario' })
  @ApiOkResponse({ type: CommentResponse })
  @ApiBadRequest('ID no es un UUID válido')
  @ApiNotFound('El comentario no existe')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.commentsService.findOne(id);
  }

  @Patch(':id')
  @IsOwner()
  @ApiOperation({ summary: 'Actualizar comentario' })
  @ApiParam({ name: 'id', format: 'uuid', description: 'ID del comentario' })
  @ApiTextResponse(200, 'Comentario actualizado correctamente')
  @ApiBadRequest('ID no es un UUID válido o body inválido')
  @ApiNotFound('El comentario no existe')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateCommentDto: UpdateCommentDto) {
    return this.commentsService.update(id, updateCommentDto);
  }

  @Delete(':id')
  @IsOwner()
  @ApiOperation({ summary: 'Eliminar comentario' })
  @ApiParam({ name: 'id', format: 'uuid', description: 'ID del comentario' })
  @ApiTextResponse(200, 'Comentario Eliminado Correctamente')
  @ApiBadRequest('ID no es un UUID válido')
  @ApiNotFound('El comentario no existe')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.commentsService.remove(id);
  }
}
