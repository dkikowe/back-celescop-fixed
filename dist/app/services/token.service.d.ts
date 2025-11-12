import { User } from '@prisma/client';
import jwt from 'jsonwebtoken';
declare class TokenService {
    generateTokens(payload: any): {
        accessToken: string;
        refreshToken: string;
    };
    saveRefresh(token: string, userId: string): Promise<void>;
    removeRefresh(refreshToken: string): Promise<void>;
    findRefresh(refreshToken: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        token: string;
    }>;
    validateRefresh(refreshToken: string): string | jwt.JwtPayload;
    validateAccess(accessToken: string): User;
}
export declare const tokenService: TokenService;
export {};
