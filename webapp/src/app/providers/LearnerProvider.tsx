"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Learner } from "@/models/Learner";
import LearnerService from "@/services/LearnerService";
import { LearnerContext } from "../state/LearnerContext";

export function LearnerProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Learner>();
  const [list, setList] = useState<Learner[]>();
  const router = useRouter();

  async function getAll() {
    const all = await LearnerService.getAll();
    setList(all);
  }

  async function findById(id: string) {
    const result = await LearnerService.findById(id);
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
    <LearnerContext.Provider value={providedValue}>
      {children}
    </LearnerContext.Provider>
  );
}

export const useLearner = () => useContext(LearnerContext);
