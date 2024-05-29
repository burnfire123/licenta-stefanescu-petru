"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Learner } from "@/models/Learner";
import LearnerService from "@/services/LearnerService";
import { LearnerContext } from "../state/LearnerContext";
import { useToast } from "@chakra-ui/react";
import { CreateLearnerDto } from "@/dtos/CreateLearnerDto";
import { UpdateLearnerDto } from "@/dtos/UpdateLearnerDto";
import { useAuth } from "./AuthProvider";

export function LearnerProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Learner>();
  const [list, setList] = useState<Learner[]>();
  const router = useRouter();
  const toast = useToast();
  const authContext = useAuth();

  async function getAll() {
    const all = await LearnerService.getAll(authContext.token!);
    setList(all);
  }

  async function findById(id: string) {
    const result = await LearnerService.findById(id, authContext.token!);
    setCurrent(result);
    if (!result) {
      router.push("/notfound");
    }
  }

  async function deleteFn(id: string) {
    const result = await LearnerService.delete(id, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Learner has been deleted",
        isClosable: true,
        position: "top",
      });
    } else {
      toast({
        title: "Error",
        description: "Learner couldn't be deleted",
        isClosable: true,
        position: "top",
      });
    }
    router.push("/learners");
  }

  async function create(data: CreateLearnerDto) {
    const result = await LearnerService.create(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Learner has been created",
        isClosable: true,
        position: "top",
      });
      router.push(`/learner/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Learner couldn't be created",
        isClosable: true,
        position: "top",
      });
    }
  }

  async function update(data: UpdateLearnerDto) {
    const result = await LearnerService.update(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Learner has been updated",
        isClosable: true,
        position: "top",
      });
      await findById(data.id);
    } else {
      toast({
        title: "Error",
        description: "Learner couldn't be updated",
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
    <LearnerContext.Provider value={providedValue}>
      {children}
    </LearnerContext.Provider>
  );
}

export const useLearner = () => useContext(LearnerContext);
