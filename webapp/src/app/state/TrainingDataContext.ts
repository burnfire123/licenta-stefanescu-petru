import { TrainingData } from "@/models/TrainingData";
import { createContext } from "react";

export type TrainingDataContextType = {
	current?: TrainingData;
	list?: TrainingData[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
};
export const TrainingDataContext = createContext<TrainingDataContextType | undefined>(undefined);