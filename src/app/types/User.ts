import { UserRole } from "./enums/UserRole";

export type User = {
    id: number;
    username: string;
    password: string;
    email: string;
    role: UserRole;
};