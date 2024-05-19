"use client";
import { useArticle } from "@/app/providers/ArticleProvider";
import { AddIcon } from "@chakra-ui/icons";
import { Button, Flex, Grid, GridItem, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useEffect } from "react";

export default function ArticlesPage() {
  const articleContext = useArticle();
  useEffect(() => {
    articleContext?.getAll();
  }, []);
  return (
    <Stack>
      <Flex paddingY="16px" alignItems={"center"}>
        <Button leftIcon={<AddIcon color="white" />}>
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {articleContext?.list ? (
          articleContext.list.map((article) => (
            <Link href={`/article/${article.id}`}>
              <Grid
                h="100px"
                alignItems={"center"}
                boxShadow={"lg"}
                templateColumns={"150px 1fr"}
                paddingX="16px"
              >
                <GridItem>
                  <img
                    src={article.publication.imageUrl || ""}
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
