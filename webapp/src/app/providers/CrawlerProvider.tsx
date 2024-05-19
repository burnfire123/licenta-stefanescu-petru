"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { CrawlerContext } from "../state/CrawlerContext";
import CrawlerService from "@/services/CrawlerService";
import { Crawler } from "@/models/Crawler";

export function CrawlerProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Crawler>();
  const [list, setList] = useState<Crawler[]>();
  const router = useRouter();

  async function getAll() {
    const all = await CrawlerService.getAll();
    setList(all);
  }

  async function findById(id: string) {
    const result = await CrawlerService.findById(id);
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
    <CrawlerContext.Provider value={providedValue}>
      {children}
    </CrawlerContext.Provider>
  );
}

export const useCrawler = () => useContext(CrawlerContext);
