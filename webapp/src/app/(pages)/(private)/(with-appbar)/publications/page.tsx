"use client";
import { Publication } from "@/models/Publication";
import PublicationService from "@/services/PublicationService";
import { AddIcon } from "@chakra-ui/icons";
import { Button, Flex, Grid, GridItem, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>();
  useEffect(() => {
    async function fetchData() {
      const all = await PublicationService.getAll();
      setPublications(all);
    }
    fetchData();
  }, []);
  return (
    <Stack paddingX="32px" paddingY="32px">
      <Flex paddingY="16px" alignItems={"center"}>
        <Button leftIcon={<AddIcon color="white" />}>
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {publications ? (
          publications.map((publication) => (
            <Grid
              h="100px"
              alignItems={"center"}
              boxShadow={"lg"}
              templateColumns={"150px 1fr"}
              paddingX="16px"
            >
              <GridItem>
                <img
                  src={publication.imageUrl || ""}
                  alt={"Publication image"}
                  width={64}
                  height={64}
                />
              </GridItem>
              <GridItem>
                <Link href={`/publication/${publication.id}`}>
                  <Text
                    color="black"
                    variant="section"
                    decoration={"underline"}
                  >
                    {publication.name}
                  </Text>
                </Link>
              </GridItem>
            </Grid>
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
