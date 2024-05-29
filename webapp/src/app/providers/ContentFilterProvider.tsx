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

export function ContentFilterProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<ContentFilter>();
  const [list, setList] = useState<ContentFilter[]>();
  const router = useRouter();
  const toast = useToast();
  const authContext = useAuth();

  async function getAll() {
    const all = await ContentFilterService.getAll(authContext.token!);
    setList(all);
  }

  async function findById(id: string) {
    const result = await ContentFilterService.findById(id, authContext.token!);
    setCurrent(result);
    if (!result) {
      router.push("/notfound");
    }
  }

  async function deleteFn(id: string) {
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
  }

  async function create(data: CreateContentFilterDto) {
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
  }

  async function update(data: UpdateContentFilterDto) {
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
    <ContentFilterContext.Provider value={providedValue}>
      {children}
    </ContentFilterContext.Provider>
  );
}

export const useContentFilter = () => useContext(ContentFilterContext);
