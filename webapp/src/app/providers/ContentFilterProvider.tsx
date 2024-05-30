"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { ContentFilter } from "@/models/ContentFilter";
import ContentFilterService from "@/services/ContentFilterService";
import { ContentFilterContext } from "../state/ContentFilterContext";
import { useToast } from "@chakra-ui/react";
import { CreateContentFilterDto } from "@/dtos/CreateContentFilterDto";
import { UpdateContentFilterDto } from "@/dtos/UpdateContentFilterDto";
import { useAuth } from "./AuthProvider";
import { useNotification } from "./NotificationProvider";

export function ContentFilterProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<ContentFilter>();
  const [list, setList] = useState<ContentFilter[]>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const toast = useToast();
  const authContext = useAuth();
  const notificationContext = useNotification();

  async function getAll() {
    setIsLoading(true);
    try {
      const all = await ContentFilterService.getAll(authContext.token!);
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
      const result = await ContentFilterService.findById(
        id,
        authContext.token!
      );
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
    const result = await ContentFilterService.delete(id, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Content filter has been deleted",
        isClosable: true,
        position: "top",
      });
    } else {
      toast({
        title: "Error",
        description: "Content filter couldn't be deleted",
        isClosable: true,
        position: "top",
      });
    }
    router.push("/filters");
    setIsLoading(false);
  }

  async function create(data: CreateContentFilterDto) {
    setIsLoading(true);
    const result = await ContentFilterService.create(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Content filter has been created",
        isClosable: true,
        position: "top",
      });
      router.push(`/filter/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Content filter couldn't be created",
        isClosable: true,
        position: "top",
      });
    }
    setIsLoading(false);
  }

  async function update(data: UpdateContentFilterDto) {
    setIsLoading(true);
    const result = await ContentFilterService.update(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Content filter has been updated",
        isClosable: true,
        position: "top",
      });
      await findById(data.id);
    } else {
      toast({
        title: "Error",
        description: "Content filter couldn't be updated",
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
    <ContentFilterContext.Provider value={providedValue}>
      {children}
    </ContentFilterContext.Provider>
  );
}

export const useContentFilter = () => useContext(ContentFilterContext);
