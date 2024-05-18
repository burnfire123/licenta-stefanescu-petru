import { createContext } from "react";

export type AuthContextType = {
	username?: string;
	token?: string;
	login(username: string, password: string): Promise<void>;
	logout(): Promise<void>;
};
export const AuthContext = createContext<AuthContextType | undefined>(undefined);