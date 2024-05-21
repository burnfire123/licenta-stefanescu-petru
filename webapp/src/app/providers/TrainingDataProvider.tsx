"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { TrainingData } from "@/models/TrainingData";
import TrainingDataService from "@/services/TrainingDataService";
import { TrainingDataContext } from "../state/TrainingDataContext";
import { useToast } from "@chakra-ui/react";
import { CreateTrainingDataDto } from "@/dtos/CreateTrainingDataDto";
import { UpdateTrainingDataDto } from "@/dtos/UpdateTrainingDataDto";

export function TrainingDataProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<TrainingData>();
  const [list, setList] = useState<TrainingData[]>();
  const router = useRouter();
  const toast = useToast();

  async function getAll() {
    const all = await TrainingDataService.getAll();
    setList(all);
  }

  async function findById(id: string) {
    const result = await TrainingDataService.findById(id);
    setCurrent(result);
    if (!result) {
      router.push("/notfound");
    }
  }

  async function deleteFn(id: string) {
    const result = await TrainingDataService.delete(id);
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
  }

  async function create(data: CreateTrainingDataDto) {
    const result = await TrainingDataService.create(data);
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
  }

  async function update(data: UpdateTrainingDataDto) {
    const result = await TrainingDataService.update(data);
    if (result) {
      toast({
        title: "Success",
        description: "Training data has been updated",
        isClosable: true,
        position: "top",
      });
      router.push(`/trainingData/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Training data couldn't be updated",
        isClosable: true,
        position: "top",
      });
    }
  }

  const providedValue = {
    current,
    list,
    getAll,
    findById,
    delete: deleteFn,
    create,
    update,
  };

  return (
    <TrainingDataContext.Provider value={providedValue}>
      {children}
    </TrainingDataContext.Provider>
  );
}

export const useTrainingData = () => useContext(TrainingDataContext);
