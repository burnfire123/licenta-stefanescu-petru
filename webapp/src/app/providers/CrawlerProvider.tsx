"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { CrawlerContext } from "../state/CrawlerContext";
import CrawlerService from "@/services/CrawlerService";
import { Crawler } from "@/models/Crawler";
import { CreateCrawlerDto } from "@/dtos/CreateCrawlerDto";
import { UpdateCrawlerDto } from "@/dtos/UpdateCrawlerDto";
import { useAuth } from "./AuthProvider";
import { useNotification } from "./NotificationProvider";

export function CrawlerProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Crawler>();
  const [list, setList] = useState<Crawler[]>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const authContext = useAuth();
  const notificationContext = useNotification();

  async function getAll() {
    setIsLoading(true);
    try {
      const all = await CrawlerService.getAll(authContext.token!);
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
      const result = await CrawlerService.findById(id, authContext.token!);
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
      await CrawlerService.delete(id, authContext.token!);
      notificationContext?.showSuccess("Crawler has been deleted");
      router.push("/crawlers");
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function create(data: CreateCrawlerDto) {
    setIsLoading(true);
    try {
      const result = await CrawlerService.create(data, authContext.token!);
      notificationContext?.showSuccess("Crawler has been created");
      router.push(`/crawler/${result.id}`);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function update(data: UpdateCrawlerDto) {
    setIsLoading(true);
    try {
      await CrawlerService.update(data, authContext.token!);
      notificationContext?.showSuccess("Crawler has been updated");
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
    <CrawlerContext.Provider value={providedValue}>
      {children}
    </CrawlerContext.Provider>
  );
}

export const useCrawler = () => useContext(CrawlerContext);
