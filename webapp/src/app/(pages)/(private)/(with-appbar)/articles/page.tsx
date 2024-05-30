"use client";
import { useArticle } from "@/app/providers/ArticleProvider";
import { useAuth } from "@/app/providers/AuthProvider";
import CreateArticleDialog from "@/app/sections/dialogs/CreateArticleDialog";
import { AddIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  GridItem,
  Spinner,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Link from "next/link";
import { useEffect } from "react";

export default function ArticlesPage() {
  const articleContext = useArticle();
  const createArticleDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    articleContext?.getAll();
  }, [authContext.token]);
  if (!articleContext || articleContext.isLoading) {
    return <Spinner color="black" />;
  }
  return (
    <Stack>
      <CreateArticleDialog disclosure={createArticleDisclosure} />
      <Flex paddingY="16px" alignItems={"center"}>
        <Button
          leftIcon={<AddIcon color="white" />}
          onClick={() => createArticleDisclosure.onOpen()}
        >
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {articleContext?.list?.length ? (
          articleContext.list.map((article, idx) => (
            <Link href={`/article/${article.id}`} key={idx}>
              <Grid
                h="100px"
                alignItems={"center"}
                boxShadow={"lg"}
                templateColumns={"150px 1fr"}
                paddingX="16px"
              >
                <GridItem>
                  <img
                    src={
                      article.publication.imageUrl ||
                      "/publication-not-found.png"
                    }
                    alt={"Publication image"}
                    width={64}
                    height={64}
                  />
                </GridItem>
                <GridItem>
                  <Text color="black" variant="section">
                    {article.name}
                  </Text>
                </GridItem>
              </Grid>
            </Link>
          ))
        ) : (
          <Text color="black" w="full" textAlign={"center"}>
            No results.
          </Text>
        )}
      </Stack>
    </Stack>
  );
}
