"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { PublicationContext } from "../state/PublicationContext";
import { Publication } from "@/models/Publication";
import PublicationService from "@/services/PublicationService";
import { useToast } from "@chakra-ui/react";
import { CreatePublicationDto } from "@/dtos/CreatePublicationDto";
import { UpdatePublicationDto } from "@/dtos/UpdatePublicationDto";
import { useAuth } from "./AuthProvider";
import { useNotification } from "./NotificationProvider";

export function PublicationProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Publication>();
  const [list, setList] = useState<Publication[]>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const toast = useToast();
  const notificationContext = useNotification();
  const authContext = useAuth();

  async function getAll() {
    setIsLoading(true);
    try {
      const all = await PublicationService.getAll(authContext.token!);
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
      const result = await PublicationService.findById(id, authContext.token!);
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
    const result = await PublicationService.delete(id, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Publication has been deleted",
        isClosable: true,
        position: "top",
      });
    } else {
      toast({
        title: "Error",
        description: "Publication couldn't be deleted",
        isClosable: true,
        position: "top",
      });
    }
    router.push("/publications");
    setIsLoading(false);
  }

  async function create(data: CreatePublicationDto) {
    setIsLoading(true);
    const result = await PublicationService.create(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Publication has been created",
        isClosable: true,
        position: "top",
      });
      router.push(`/publication/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Publication couldn't be created",
        isClosable: true,
        position: "top",
      });
    }
    setIsLoading(false);
  }

  async function update(data: UpdatePublicationDto) {
    setIsLoading(true);
    const result = await PublicationService.update(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Publication has been updated",
        isClosable: true,
        position: "top",
      });
      await findById(data.id);
    } else {
      toast({
        title: "Error",
        description: "Publication couldn't be updated",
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
    <PublicationContext.Provider value={providedValue}>
      {children}
    </PublicationContext.Provider>
  );
}

export const usePublication = () => useContext(PublicationContext);
