import { Learner } from "@/models/Learner";
import { createContext } from "react";

export type LearnerContextType = {
	current?: Learner;
	list?: Learner[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
};
export const LearnerContext = createContext<LearnerContextType | undefined>(undefined);