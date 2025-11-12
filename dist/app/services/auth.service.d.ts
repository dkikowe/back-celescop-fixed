import { UserDto } from '../dtos/user.dto';
import { InitData } from '../typing/interfaces';
interface Data {
    initData: InitData;
}
declare class AuthService {
    auth(data: Data): Promise<{
        accessToken: string;
        refreshToken: string;
        user: UserDto;
    }>;
    refresh(refreshToken: string): Promise<{
        user: UserDto;
        accessToken: string;
        refreshToken: string;
    }>;
}
export declare const authService: AuthService;
export {};
