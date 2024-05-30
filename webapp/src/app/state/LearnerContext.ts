import { CreateLearnerDto } from "@/dtos/CreateLearnerDto";
import { UpdateLearnerDto } from "@/dtos/UpdateLearnerDto";
import { Learner } from "@/models/Learner";
import { createContext } from "react";

export type LearnerContextType = {
	current?: Learner;
	list?: Learner[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
	create(data: CreateLearnerDto): Promise<void>;
	update(data: UpdateLearnerDto): Promise<void>;
	isLoading: boolean;
};
export const LearnerContext = createContext<LearnerContextType | undefined>(undefined);