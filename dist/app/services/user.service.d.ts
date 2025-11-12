declare class UserService {
    getUserById(userId: string): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        username: string;
        photoUrl: string;
        inviteCode: string;
        chatId: string | null;
        weekReport: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getUserByInviteCode(inviteCode: string): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        username: string;
        photoUrl: string;
        inviteCode: string;
        chatId: string | null;
        weekReport: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    editUser(userId: string, data: any): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        username: string;
        photoUrl: string;
        inviteCode: string;
        chatId: string | null;
        weekReport: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    editUserPhoto(userId: string, fileBuffer: Buffer): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        username: string;
        photoUrl: string;
        inviteCode: string;
        chatId: string | null;
        weekReport: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
export declare const userService: UserService;
export {};
