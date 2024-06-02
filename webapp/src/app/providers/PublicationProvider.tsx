"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { PublicationContext } from "../state/PublicationContext";
import { Publication } from "@/models/Publication";
import PublicationService from "@/services/PublicationService";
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
    try {
      await PublicationService.delete(id, authContext.token!);
      notificationContext?.showSuccess("Publication has been deleted");
      router.push("/publications");
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function create(data: CreatePublicationDto) {
    setIsLoading(true);
    try {
      const result = await PublicationService.create(data, authContext.token!);
      notificationContext?.showSuccess("Publication has been created");
      router.push(`/publication/${result.id}`);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function update(data: UpdatePublicationDto) {
    setIsLoading(true);
    try {
      await PublicationService.update(data, authContext.token!);
      notificationContext?.showSuccess("Publication has been updated");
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
    <PublicationContext.Provider value={providedValue}>
      {children}
    </PublicationContext.Provider>
  );
}

export const usePublication = () => useContext(PublicationContext);
