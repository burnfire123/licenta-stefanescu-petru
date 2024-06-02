"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { TrainingData } from "@/models/TrainingData";
import TrainingDataService from "@/services/TrainingDataService";
import { TrainingDataContext } from "../state/TrainingDataContext";
import { CreateTrainingDataDto } from "@/dtos/CreateTrainingDataDto";
import { UpdateTrainingDataDto } from "@/dtos/UpdateTrainingDataDto";
import { useAuth } from "./AuthProvider";
import { useNotification } from "./NotificationProvider";

export function TrainingDataProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<TrainingData>();
  const [list, setList] = useState<TrainingData[]>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const authContext = useAuth();
  const notificationContext = useNotification();

  async function getAll() {
    setIsLoading(true);
    try {
      const all = await TrainingDataService.getAll(authContext.token!);
      setList(all);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function findById(id: string) {
    setIsLoading(true);
    try {
      const result = await TrainingDataService.findById(id, authContext.token!);
      setCurrent(result);
      if (!result) {
        router.push("/notfound");
      }
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function deleteFn(id: string) {
    setIsLoading(true);
    try {
      await TrainingDataService.delete(id, authContext.token!);
      notificationContext?.showSuccess("Training data has been deleted");
      router.push("/trainingData");
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function create(data: CreateTrainingDataDto) {
    setIsLoading(true);
    try {
      const result = await TrainingDataService.create(data, authContext.token!);
      notificationContext?.showSuccess("Training data has been created");
      router.push(`/trainingData/${result.id}`);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function update(data: UpdateTrainingDataDto) {
    setIsLoading(true);
    try {
      await TrainingDataService.update(data, authContext.token!);
      notificationContext?.showSuccess("Training data has been updated");
      await findById(data.id);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  const providedValue = {
    current,
    list,
    getAll,
    findById,
    delete: deleteFn,
    create,
    update,
    isLoading,
  };

  return (
    <TrainingDataContext.Provider value={providedValue}>
      {children}
    </TrainingDataContext.Provider>
  );
}

export const useTrainingData = () => useContext(TrainingDataContext);
