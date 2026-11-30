import { PaginatedResponse } from '../interfaces/index.js';

export const paginate = <T>(data: T[], total: number, limit: number, page: number): PaginatedResponse<T> => {
    return {
        data,
        total,
        lastPage:  Math.ceil(total / limit),
        currentPage: page
    };
}
