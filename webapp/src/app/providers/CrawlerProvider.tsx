"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { CrawlerContext } from "../state/CrawlerContext";
import CrawlerService from "@/services/CrawlerService";
import { Crawler } from "@/models/Crawler";
import { useToast } from "@chakra-ui/react";
import { CreateCrawlerDto } from "@/dtos/CreateCrawlerDto";
import { UpdateCrawlerDto } from "@/dtos/UpdateCrawlerDto";
import { useAuth } from "./AuthProvider";

export function CrawlerProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Crawler>();
  const [list, setList] = useState<Crawler[]>();
  const router = useRouter();
  const toast = useToast();
  const authContext = useAuth();

  async function getAll() {
    const all = await CrawlerService.getAll(authContext.token!);
    setList(all);
  }

  async function findById(id: string) {
    const result = await CrawlerService.findById(id, authContext.token!);
    setCurrent(result);
    if (!result) {
      router.push("/notfound");
    }
  }

  async function deleteFn(id: string) {
    const result = await CrawlerService.delete(id, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Crawler has been deleted",
        isClosable: true,
        position: "top",
      });
    } else {
      toast({
        title: "Error",
        description: "Crawler couldn't be deleted",
        isClosable: true,
        position: "top",
      });
    }
    router.push("/crawlers");
  }

  async function create(data: CreateCrawlerDto) {
    const result = await CrawlerService.create(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Crawler has been created",
        isClosable: true,
        position: "top",
      });
      router.push(`/crawler/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Crawler couldn't be created",
        isClosable: true,
        position: "top",
      });
    }
  }

  async function update(data: UpdateCrawlerDto) {
    const result = await CrawlerService.update(data, authContext.token!);
    if (result) {
      toast({
        title: "Success",
        description: "Crawler has been updated",
        isClosable: true,
        position: "top",
      });
      await findById(data.id);
    } else {
      toast({
        title: "Error",
        description: "Crawler couldn't be updated",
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
    <CrawlerContext.Provider value={providedValue}>
      {children}
    </CrawlerContext.Provider>
  );
}

export const useCrawler = () => useContext(CrawlerContext);
