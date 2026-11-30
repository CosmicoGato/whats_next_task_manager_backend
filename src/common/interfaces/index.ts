export class PaginatedResponse<T> {
    data: T[];
    total: number;
    lastPage: number;
    currentPage: number;
}