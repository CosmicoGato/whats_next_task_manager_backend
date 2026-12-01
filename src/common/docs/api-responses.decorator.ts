import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiExtraModels,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiResponse,
  ApiUnauthorizedResponse,
  getSchemaPath,
} from '@nestjs/swagger';
import { ErrorResponse } from './error.response.js';
import { PaginatedMetaResponse } from './paginated.response.js';

export const ApiTextResponse = (status: number, example: string, description?: string) =>
  ApiResponse({
    status,
    description,
    content: { 'text/html': { schema: { type: 'string', example } } },
  });

export const ApiEmptyResponse = (status: number, description: string) =>
  ApiResponse({ status, description });

export const ApiBadRequest = (description = 'Datos inválidos') =>
  ApiBadRequestResponse({ description, type: ErrorResponse });

export const ApiUnauthorized = (description = 'Token ausente, inválido o usuario inactivo') =>
  ApiUnauthorizedResponse({ description, type: ErrorResponse });

export const ApiNotFound = (description = 'Recurso no encontrado') =>
  ApiNotFoundResponse({ description, type: ErrorResponse });

export const ApiPaginatedResponse = <T extends Type<unknown>>(model: T) =>
  applyDecorators(
    ApiExtraModels(PaginatedMetaResponse, model),
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(PaginatedMetaResponse) },
          {
            properties: {
              data: { type: 'array', items: { $ref: getSchemaPath(model) } },
            },
            required: ['data'],
          },
        ],
      },
    }),
  );
