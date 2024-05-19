"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Article } from "@/models/Article";
import ArticleService from "@/services/ArticleService";
import { ArticleContext } from "../state/ArticleContext";

export function ArticleProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Article>();
  const [list, setList] = useState<Article[]>();
  const router = useRouter();

  async function getAll() {
    const all = await ArticleService.getAll();
    setList(all);
  }

  async function findById(id: string) {
    const result = await ArticleService.findById(id);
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
    <ArticleContext.Provider value={providedValue}>
      {children}
    </ArticleContext.Provider>
  );
}

export const useArticle = () => useContext(ArticleContext);
