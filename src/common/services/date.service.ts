import { BadRequestException, Injectable } from '@nestjs/common';

export type DateUnit = 'seconds' | 'minutes' | 'hours' | 'days';

export type DateInput = Date | string | number;

export interface ZonedDateParts {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
    weekday: number;
}

const MS_PER_UNIT: Record<DateUnit, number> = {
    seconds: 1_000,
    minutes: 60_000,
    hours: 3_600_000,
    days: 86_400_000,
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const pad = (n: number, len = 2) => String(Math.abs(n)).padStart(len, '0');

@Injectable()
export class DateService {
    readonly timeZone: string;
    private readonly partsFormatter: Intl.DateTimeFormat;

    constructor() {
        this.timeZone = process.env.APP_TIMEZONE?.trim() || 'UTC';
        try {
            this.partsFormatter = new Intl.DateTimeFormat('en-US', {
                timeZone: this.timeZone,
                hourCycle: 'h23',
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
                hour: 'numeric',
                minute: 'numeric',
                second: 'numeric',
                weekday: 'short',
            });
        } catch {
            throw new Error(
                `APP_TIMEZONE inválida: "${this.timeZone}". Usa un identificador IANA, ej. "America/Guatemala".`,
            );
        }
    }

    now(): Date {
        return new Date();
    }

    currentDate(): string {
        return this.toDateString(new Date());
    }

    currentDateTime(): string {
        return this.toISOString(new Date());
    }

    currentParts(): ZonedDateParts {
        return this.getParts(new Date());
    }

    parse(value: DateInput): Date {
        const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
        if (Number.isNaN(date.getTime())) throw new BadRequestException(`Fecha inválida: ${String(value)}`);
        return date;
    }

    isValid(value: unknown): boolean {
        if (!(value instanceof Date) && typeof value !== 'string' && typeof value !== 'number') return false;
        return !Number.isNaN(new Date(value).getTime());
    }

    getParts(value: DateInput = new Date()): ZonedDateParts {
        const map: Record<string, string> = {};
        for (const { type, value: v } of this.partsFormatter.formatToParts(this.parse(value))) map[type] = v;

        return {
            year: Number(map.year),
            month: Number(map.month),
            day: Number(map.day),
            hour: Number(map.hour),
            minute: Number(map.minute),
            second: Number(map.second),
            weekday: WEEKDAYS.indexOf(map.weekday),
        };
    }

    getOffsetMinutes(value: DateInput = new Date()): number {
        const date = this.parse(value);
        const p = this.getParts(date);
        const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
        const truncated = Math.floor(date.getTime() / 1000) * 1000;
        return Math.round((asUtc - truncated) / 60_000);
    }

    fromZoned(year: number, month: number, day: number, hour = 0, minute = 0, second = 0, ms = 0): Date {
        const guess = Date.UTC(year, month - 1, day, hour, minute, second, ms);
        const firstOffset = this.getOffsetMinutes(guess);
        let result = guess - firstOffset * 60_000;

        const secondOffset = this.getOffsetMinutes(result);
        if (secondOffset !== firstOffset) result = guess - secondOffset * 60_000;

        return new Date(result);
    }

    toDateString(value: DateInput = new Date()): string {
        const p = this.getParts(value);
        return `${pad(p.year, 4)}-${pad(p.month)}-${pad(p.day)}`;
    }

    toTimeString(value: DateInput = new Date()): string {
        const p = this.getParts(value);
        return `${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}`;
    }

    toISOString(value: DateInput = new Date()): string {
        const date = this.parse(value);
        const offset = this.getOffsetMinutes(date);
        const sign = offset >= 0 ? '+' : '-';
        const offsetStr = `${sign}${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
        return `${this.toDateString(date)}T${this.toTimeString(date)}${offsetStr}`;
    }

    format(
        value: DateInput = new Date(),
        options: Intl.DateTimeFormatOptions = { dateStyle: 'medium', timeStyle: 'short' },
        locale = 'es-GT',
    ): string {
        return new Intl.DateTimeFormat(locale, { ...options, timeZone: this.timeZone }).format(this.parse(value));
    }

    startOfDay(value: DateInput = new Date()): Date {
        const p = this.getParts(value);
        return this.fromZoned(p.year, p.month, p.day);
    }

    endOfDay(value: DateInput = new Date()): Date {
        const p = this.getParts(value);
        return this.fromZoned(p.year, p.month, p.day, 23, 59, 59, 999);
    }

    startOfMonth(value: DateInput = new Date()): Date {
        const p = this.getParts(value);
        return this.fromZoned(p.year, p.month, 1);
    }

    endOfMonth(value: DateInput = new Date()): Date {
        const p = this.getParts(value);
        return this.fromZoned(p.year, p.month, this.daysInMonth(p.year, p.month), 23, 59, 59, 999);
    }

    daysInMonth(year: number, month: number): number {
        return new Date(Date.UTC(year, month, 0)).getUTCDate();
    }

    add(value: DateInput, amount: number, unit: DateUnit): Date {
        const date = this.parse(value);
        if (unit !== 'days') return new Date(date.getTime() + amount * MS_PER_UNIT[unit]);

        const p = this.getParts(date);
        return this.fromZoned(p.year, p.month, p.day + amount, p.hour, p.minute, p.second, date.getUTCMilliseconds());
    }

    subtract(value: DateInput, amount: number, unit: DateUnit): Date {
        return this.add(value, -amount, unit);
    }

    addHours(value: DateInput, hours: number): Date {
        return this.add(value, hours, 'hours');
    }

    addMonths(value: DateInput, amount: number): Date {
        const date = this.parse(value);
        const p = this.getParts(date);
        const total = p.month - 1 + amount;
        const year = p.year + Math.floor(total / 12);
        const month = (((total % 12) + 12) % 12) + 1;
        const day = Math.min(p.day, this.daysInMonth(year, month));
        return this.fromZoned(year, month, day, p.hour, p.minute, p.second, date.getUTCMilliseconds());
    }

    diff(a: DateInput, b: DateInput, unit: DateUnit): number {
        return Math.trunc((this.parse(a).getTime() - this.parse(b).getTime()) / MS_PER_UNIT[unit]);
    }

    diffInCalendarDays(a: DateInput, b: DateInput): number {
        const pa = this.getParts(a);
        const pb = this.getParts(b);
        const utcA = Date.UTC(pa.year, pa.month - 1, pa.day);
        const utcB = Date.UTC(pb.year, pb.month - 1, pb.day);
        return Math.round((utcA - utcB) / MS_PER_UNIT.days);
    }

    isBefore(a: DateInput, b: DateInput): boolean {
        return this.parse(a).getTime() < this.parse(b).getTime();
    }

    isAfter(a: DateInput, b: DateInput): boolean {
        return this.parse(a).getTime() > this.parse(b).getTime();
    }

    isPast(value: DateInput): boolean {
        return this.parse(value).getTime() < Date.now();
    }

    isFuture(value: DateInput): boolean {
        return this.parse(value).getTime() > Date.now();
    }

    isBetween(value: DateInput, start: DateInput, end: DateInput): boolean {
        const t = this.parse(value).getTime();
        return t >= this.parse(start).getTime() && t <= this.parse(end).getTime();
    }

    isSameDay(a: DateInput, b: DateInput): boolean {
        return this.toDateString(a) === this.toDateString(b);
    }

    isToday(value: DateInput): boolean {
        return this.isSameDay(value, new Date());
    }

    isWeekend(value: DateInput = new Date()): boolean {
        const { weekday } = this.getParts(value);
        return weekday === 0 || weekday === 6;
    }

    isExpired(from: DateInput, amount: number, unit: DateUnit): boolean {
        return Date.now() >= this.add(from, amount, unit).getTime();
    }
}
