import { createContext } from "react";

export type AuthContextType = {
	showSuccess(message: string): void;
	showError(message: string): void;
};
export const NotificationContext = createContext<AuthContextType | undefined>(undefined);