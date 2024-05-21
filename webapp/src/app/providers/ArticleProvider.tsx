"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Article } from "@/models/Article";
import ArticleService from "@/services/ArticleService";
import { ArticleContext } from "../state/ArticleContext";
import { useToast } from "@chakra-ui/react";
import { CreateArticleDto } from "@/dtos/CreateArticleDto";
import { UpdateArticleDto } from "@/dtos/UpdateArticleDto";

export function ArticleProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Article>();
  const [list, setList] = useState<Article[]>();
  const router = useRouter();
  const toast = useToast();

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

  async function deleteFn(id: string) {
    const result = await ArticleService.delete(id);
    if (result) {
      toast({
        title: "Success",
        description: "Article has been deleted",
        isClosable: true,
        position: "top",
      });
    } else {
      toast({
        title: "Error",
        description: "Article couldn't be deleted",
        isClosable: true,
        position: "top",
      });
    }
    router.push("/articles");
  }

  async function create(data: CreateArticleDto) {
    const result = await ArticleService.create(data);
    if (result) {
      toast({
        title: "Success",
        description: "Article has been created",
        isClosable: true,
        position: "top",
      });
      router.push(`/article/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Article couldn't be created",
        isClosable: true,
        position: "top",
      });
    }
  }

  async function update(data: UpdateArticleDto) {
    const result = await ArticleService.update(data);
    if (result) {
      toast({
        title: "Success",
        description: "Article has been updated",
        isClosable: true,
        position: "top",
      });
      router.push(`/article/${result.id}`);
    } else {
      toast({
        title: "Error",
        description: "Article couldn't be updated",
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
    <ArticleContext.Provider value={providedValue}>
      {children}
    </ArticleContext.Provider>
  );
}

export const useArticle = () => useContext(ArticleContext);
