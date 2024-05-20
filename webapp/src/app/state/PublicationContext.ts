import { Publication } from "@/models/Publication";
import { createContext } from "react";

export type PublicationContextType = {
	current?: Publication;
	list?: Publication[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
};
export const PublicationContext = createContext<PublicationContextType | undefined>(undefined);