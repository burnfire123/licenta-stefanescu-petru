"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { PublicationContext } from "../state/PublicationContext";
import { Publication } from "@/models/Publication";
import PublicationService from "@/services/PublicationService";

export function PublicationProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Publication>();
  const [list, setList] = useState<Publication[]>();
  const router = useRouter();

  async function getAll() {
    const all = await PublicationService.getAll();
    setList(all);
  }

  async function findById(id: string) {
    const result = await PublicationService.findById(id);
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
    <PublicationContext.Provider value={providedValue}>
      {children}
    </PublicationContext.Provider>
  );
}

export const usePublication = () => useContext(PublicationContext);
