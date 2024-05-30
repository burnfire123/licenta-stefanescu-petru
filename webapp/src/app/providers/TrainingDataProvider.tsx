"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { TrainingData } from "@/models/TrainingData";
import TrainingDataService from "@/services/TrainingDataService";
import { TrainingDataContext } from "../state/TrainingDataContext";
import { useToast } from "@chakra-ui/react";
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
  const toast = useToast();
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
    const result = await TrainingDataService.delete(id, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Training data has been deleted",
        isClosable: true,
        position: "top",
      });
    } else {
      toast({
        title: "Error",
        description: "Training data couldn't be deleted",
        isClosable: true,
        position: "top",
      });
    }
    router.push("/trainingData");
    setIsLoading(false);
  }

  async function create(data: CreateTrainingDataDto) {
    setIsLoading(true);
    const result = await TrainingDataService.create(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Training data has been created",
        isClosable: true,
        position: "top",
      });
      router.push(`/trainingData/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Training data couldn't be created",
        isClosable: true,
        position: "top",
      });
    }
    setIsLoading(false);
  }

  async function update(data: UpdateTrainingDataDto) {
    setIsLoading(true);
    const result = await TrainingDataService.update(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Training data has been updated",
        isClosable: true,
        position: "top",
      });
      await findById(data.id);
    } else {
      toast({
        title: "Error",
        description: "Training data couldn't be updated",
        isClosable: true,
        position: "top",
      });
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
