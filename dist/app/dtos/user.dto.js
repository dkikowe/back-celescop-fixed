"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDto = void 0;
class UserDto {
    constructor(user) {
        this.firstName = user.firstName;
        this.lastName = user.lastName;
        this.username = user.username;
        this.photoUrl = user.photoUrl;
        this.id = user.id;
        this.inviteCode = user.inviteCode;
        this.chatId = user.chatId;
    }
}
exports.UserDto = UserDto;
//# sourceMappingURL=user.dto.js.map