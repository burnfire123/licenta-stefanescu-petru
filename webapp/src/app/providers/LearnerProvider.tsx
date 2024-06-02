"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Learner } from "@/models/Learner";
import LearnerService from "@/services/LearnerService";
import { LearnerContext } from "../state/LearnerContext";
import { CreateLearnerDto } from "@/dtos/CreateLearnerDto";
import { UpdateLearnerDto } from "@/dtos/UpdateLearnerDto";
import { useAuth } from "./AuthProvider";
import { useNotification } from "./NotificationProvider";

export function LearnerProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Learner>();
  const [list, setList] = useState<Learner[]>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const authContext = useAuth();
  const notificationContext = useNotification();

  async function getAll() {
    setIsLoading(true);
    try {
      const all = await LearnerService.getAll(authContext.token!);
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
      const result = await LearnerService.findById(id, authContext.token!);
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
      await LearnerService.delete(id, authContext.token!);
      notificationContext?.showSuccess("Learner has been deleted");
      router.push("/learners");
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function create(data: CreateLearnerDto) {
    setIsLoading(true);
    try {
      const result = await LearnerService.create(data, authContext.token!);
      notificationContext?.showSuccess("Learner has been created");
      router.push(`/learner/${result.id}`);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function update(data: UpdateLearnerDto) {
    setIsLoading(true);
    try {
      await LearnerService.update(data, authContext.token!);
      notificationContext?.showSuccess("Learner has been updated");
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
    <LearnerContext.Provider value={providedValue}>
      {children}
    </LearnerContext.Provider>
  );
}

export const useLearner = () => useContext(LearnerContext);
