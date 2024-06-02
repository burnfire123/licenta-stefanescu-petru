import { User } from "@/models/User";
import { createContext } from "react";

export type AuthContextType = {
	username: string | null;
	token?: string | null;
	login(username: string, password: string): Promise<void>;
	logout(): Promise<void>;
	isLoading: boolean;
	currentUser?: User;
};
export const AuthContext = createContext<AuthContextType>({
	username: null,
	token: null,
	login: async (username, password) => { },
	logout: async () => { },
	isLoading: false,
});