"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { TrainingData } from "@/models/TrainingData";
import TrainingDataService from "@/services/TrainingDataService";
import { TrainingDataContext } from "../state/TrainingDataContext";

export function TrainingDataProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<TrainingData>();
  const [list, setList] = useState<TrainingData[]>();
  const router = useRouter();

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

  const providedValue = {
    current,
    list,
    getAll,
    findById,
  };

  return (
    <TrainingDataContext.Provider value={providedValue}>
      {children}
    </TrainingDataContext.Provider>
  );
}

export const useTrainingData = () => useContext(TrainingDataContext);
