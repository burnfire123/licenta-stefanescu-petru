"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { usePublication } from "@/app/providers/PublicationProvider";
import CreatePublicationDialog from "@/app/sections/dialogs/CreatePublicationDialog";
import { joiSchema } from "@/dtos/CreatePublicationDto";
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

export default function PublicationsPage() {
  const publicationContext = usePublication();
  const createPublicationDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    async function fetchData() {
      await publicationContext?.getAll();
    }
    fetchData();
  }, [authContext.token]);
  if (!publicationContext || publicationContext.isLoading) {
    return <Spinner color="black" />;
  }
  return (
    <Stack>
      <CreatePublicationDialog disclosure={createPublicationDisclosure} />
      <Flex paddingY="16px" alignItems={"center"}>
        <Button
          leftIcon={<AddIcon color="white" />}
          onClick={() => createPublicationDisclosure.onOpen()}
        >
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {publicationContext?.list?.length ? (
          publicationContext.list.map((publication, idx) => (
            <Link href={`/publication/${publication.id}`} key={idx}>
              <Grid
                h="100px"
                alignItems={"center"}
                boxShadow={"lg"}
                templateColumns={"150px 1fr"}
                paddingX="16px"
              >
                <GridItem>
                  <img
                    src={publication.imageUrl || "/publication-not-found.png"}
                    alt={"Publication image"}
                    width={64}
                    height={64}
                  />
                </GridItem>
                <GridItem>
                  <Text color="black" variant="section">
                    {publication.name}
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
