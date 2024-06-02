import { CreateTrainingDataDto } from "@/dtos/CreateTrainingDataDto";
import { UpdateTrainingDataDto } from "@/dtos/UpdateTrainingDataDto";
import { TrainingData } from "@/models/TrainingData";
import { createContext } from "react";

export type TrainingDataContextType = {
	current?: TrainingData;
	list?: TrainingData[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
	create(data: CreateTrainingDataDto): Promise<void>;
	update(data: UpdateTrainingDataDto): Promise<void>;
	isLoading: boolean;
};
export const TrainingDataContext = createContext<TrainingDataContextType | undefined>(undefined);