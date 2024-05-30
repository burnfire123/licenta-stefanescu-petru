"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useCrawler } from "@/app/providers/CrawlerProvider";
import CreateCrawlerDialog from "@/app/sections/dialogs/CreateCrawlerDialog";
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

export default function CrawlersPage() {
  const crawlerContext = useCrawler();
  const createCrawlerDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    crawlerContext?.getAll();
  }, [authContext.token]);
  if (!crawlerContext || crawlerContext.isLoading) {
    return <Spinner color="black" />;
  }
  return (
    <Stack>
      <CreateCrawlerDialog disclosure={createCrawlerDisclosure} />
      <Flex paddingY="16px" alignItems={"center"}>
        <Button
          leftIcon={<AddIcon color="white" />}
          onClick={() => createCrawlerDisclosure.onOpen()}
        >
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {crawlerContext?.list?.length ? (
          crawlerContext.list.map((crawler, idx) => (
            <Link href={`/crawler/${crawler.id}`} key={idx}>
              <Grid
                h="100px"
                alignItems={"center"}
                boxShadow={"lg"}
                templateColumns={"1fr"}
                paddingX="16px"
              >
                <GridItem>
                  <Text color="black" variant="section">
                    {crawler.id}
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
