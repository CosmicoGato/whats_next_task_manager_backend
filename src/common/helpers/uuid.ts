
import { ParseUUIDPipe } from '@nestjs/common';

export const validateUUID = async (value: string): Promise<string | null | undefined> => {
    return await new ParseUUIDPipe().transform(value, {
        type: 'param',
        data: 'id',
    });
};