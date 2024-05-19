"use client";
import { useContentFilter } from "@/app/providers/ContentFilterProvider";
import { AddIcon } from "@chakra-ui/icons";
import { Button, Flex, Grid, GridItem, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useEffect } from "react";

export default function ContentFiltersPage() {
  const contentFilterContext = useContentFilter();
  useEffect(() => {
    contentFilterContext?.getAll();
  }, []);
  return (
    <Stack>
      <Flex paddingY="16px" alignItems={"center"}>
        <Button leftIcon={<AddIcon color="white" />}>
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {contentFilterContext?.list ? (
          contentFilterContext.list.map((contentFilter) => (
            <Link href={`/filter/${contentFilter.id}`}>
              <Grid
                h="100px"
                alignItems={"center"}
                boxShadow={"lg"}
                templateColumns={"1fr"}
                paddingX="16px"
              >
                <GridItem>
                  <Text color="black" variant="section">
                    {contentFilter.name || contentFilter.id}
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
