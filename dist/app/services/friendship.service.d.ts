import { UserDto } from '../dtos/user.dto';
declare class FriendshipService {
    createFriendship(userId: string, friendId: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        firstUserId: string;
        secondUserId: string;
    }>;
    removeFriendship(userId: string, friendId: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        firstUserId: string;
        secondUserId: string;
    }>;
    getFriends(userId: string): Promise<UserDto[]>;
}
export declare const friendshipService: FriendshipService;
export {};
