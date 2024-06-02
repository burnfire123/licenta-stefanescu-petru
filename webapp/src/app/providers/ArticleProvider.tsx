"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Article } from "@/models/Article";
import ArticleService from "@/services/ArticleService";
import { ArticleContext } from "../state/ArticleContext";
import { useToast } from "@chakra-ui/react";
import { CreateArticleDto } from "@/dtos/CreateArticleDto";
import { UpdateArticleDto } from "@/dtos/UpdateArticleDto";
import { useAuth } from "./AuthProvider";
import { useNotification } from "./NotificationProvider";
import { SearchContentDto } from "@/dtos/SearchContentDto";

export function ArticleProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [current, setCurrent] = useState<Article>();
  const [list, setList] = useState<Article[]>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const toast = useToast();
  const authContext = useAuth();
  const notificationContext = useNotification();

  async function getAll() {
    setIsLoading(true);
    try {
      const all = await ArticleService.getAll(authContext.token!);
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
      const result = await ArticleService.findById(id, authContext.token!);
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
      const result = await ArticleService.delete(id, authContext.token!);
      notificationContext?.showSuccess("Article has been deleted");
      router.push("/articles");
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function create(data: CreateArticleDto) {
    setIsLoading(true);
    try {
      const result = await ArticleService.create(data, authContext.token!);
      notificationContext?.showSuccess("Article has been created");
      router.push(`/article/${result.id}`);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function update(data: UpdateArticleDto) {
    setIsLoading(true);
    try {
      await ArticleService.update(data, authContext.token!);
      notificationContext?.showSuccess("Article has been updated");
      await findById(data.id);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }

  async function searchContent(data: SearchContentDto) {
    setIsLoading(true);
    try {
      const result = await ArticleService.searchContent(
        data,
        authContext.token!
      );
      setList(result);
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
    searchContent,
  };

  return (
    <ArticleContext.Provider value={providedValue}>
      {children}
    </ArticleContext.Provider>
  );
}

export const useArticle = () => useContext(ArticleContext);
