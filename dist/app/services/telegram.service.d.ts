declare class TelegramService {
    sendMessage(chatId: string, message: string): Promise<any>;
}
export declare const telegramService: TelegramService;
export {};
