"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { ContentFilter } from "@/models/ContentFilter";
import ContentFilterService from "@/services/ContentFilterService";
import { ContentFilterContext } from "../state/ContentFilterContext";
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
    try {
      await ContentFilterService.delete(id, authContext.token!);
      notificationContext?.showSuccess("Content filter has been deleted");
      router.push("/filters");
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function create(data: CreateContentFilterDto) {
    setIsLoading(true);
    try {
      const result = await ContentFilterService.create(
        data,
        authContext.token!
      );
      notificationContext?.showSuccess("Content filter has been created");
      router.push(`/filter/${result.id}`);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function update(data: UpdateContentFilterDto) {
    setIsLoading(true);
    try {
      await ContentFilterService.update(data, authContext.token!);
      notificationContext?.showSuccess("Content filter has been updated");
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
    <ContentFilterContext.Provider value={providedValue}>
      {children}
    </ContentFilterContext.Provider>
  );
}

export const useContentFilter = () => useContext(ContentFilterContext);
