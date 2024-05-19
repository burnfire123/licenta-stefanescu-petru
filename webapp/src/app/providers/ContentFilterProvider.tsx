"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { ContentFilter } from "@/models/ContentFilter";
import ContentFilterService from "@/services/ContentFilterService";
import { ContentFilterContext } from "../state/ContentFilterContext";

export function ContentFilterProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<ContentFilter>();
  const [list, setList] = useState<ContentFilter[]>();
  const router = useRouter();

  async function getAll() {
    const all = await ContentFilterService.getAll();
    setList(all);
  }

  async function findById(id: string) {
    const result = await ContentFilterService.findById(id);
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
    <ContentFilterContext.Provider value={providedValue}>
      {children}
    </ContentFilterContext.Provider>
  );
}

export const useContentFilter = () => useContext(ContentFilterContext);
