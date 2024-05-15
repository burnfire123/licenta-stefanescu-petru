import { createContext } from "react";

export type AuthContextType = {
	username: string;
	token: string;
};
export const AuthContext = createContext<AuthContextType | undefined>(undefined);