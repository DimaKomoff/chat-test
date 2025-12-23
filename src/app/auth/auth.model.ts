export interface IUser {
    id: string;
    username: string;
    channels: IChannel[];
}

export type ILoginDto = Pick<IUser, 'username'> & {
    password: string;
}

export interface IChannel {
    id: string;
    name: string;
    type: string;
    unreadCount: number;
    userCount: number;
    users: unknown[];
}

