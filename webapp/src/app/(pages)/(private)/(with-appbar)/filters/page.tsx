"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useContentFilter } from "@/app/providers/ContentFilterProvider";
import CreateContentFilterDialog from "@/app/sections/dialogs/CreateContentFilterDialog";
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

export default function ContentFiltersPage() {
  const contentFilterContext = useContentFilter();
  const createContentFilterDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    contentFilterContext?.getAll();
  }, [authContext.token]);
  if (!contentFilterContext || contentFilterContext.isLoading) {
    return <Spinner color="black" />;
  }
  return (
    <Stack>
      <CreateContentFilterDialog disclosure={createContentFilterDisclosure} />
      <Flex paddingY="16px" alignItems={"center"}>
        <Button
          leftIcon={<AddIcon color="white" />}
          onClick={() => createContentFilterDisclosure.onOpen()}
        >
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {contentFilterContext?.list?.length ? (
          contentFilterContext.list.map((contentFilter, idx) => (
            <Link href={`/filter/${contentFilter.id}`} key={idx}>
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
