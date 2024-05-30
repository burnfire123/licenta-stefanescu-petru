"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { usePublication } from "@/app/providers/PublicationProvider";
import UpdatePublicationDialog from "@/app/sections/dialogs/UpdatePublicationDialog";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  GridItem,
  Image,
  List,
  ListItem,
  Spinner,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export default function PublicationPage() {
  const publicationContext = usePublication();
  const params = useParams<{ id: string }>();
  const updatePublicationDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    async function fetchData() {
      await publicationContext?.findById(params.id);
    }
    fetchData();
  }, [authContext.token]);
  if (!publicationContext?.current) {
    return <Spinner color="black" />;
  }
  return (
    <Grid templateColumns={"1fr 1fr"} h="70vh">
      <Stack gap="16px">
        <UpdatePublicationDialog disclosure={updatePublicationDisclosure} />
        <Flex gap="32px" alignItems={"center"}>
          <Image
            src={
              publicationContext?.current?.imageUrl ||
              "/publication-not-found.png"
            }
            alt="Publication image"
            width="150px"
            height="150px"
            boxShadow={"xl"}
          />
          <Stack gap="32px">
            <Text color="black" variant="heading">
              {publicationContext?.current?.name}
            </Text>
            <Link href={publicationContext?.current?.url! || ""}>
              <Text color="blue.700" variant="section">
                {publicationContext?.current?.url!}
              </Text>
            </Link>
          </Stack>
        </Flex>
        <Text variant="content" color="black">
          {publicationContext?.current?.description}
        </Text>
        <Grid templateColumns={"1fr 1fr 1fr 1fr 1fr"} gap="8px">
          <Button
            leftIcon={<EditIcon color="white" />}
            onClick={() => updatePublicationDisclosure.onOpen()}
          >
            <Text>Update</Text>
          </Button>
          <Button
            leftIcon={<DeleteIcon color="white" />}
            onClick={() =>
              publicationContext?.delete(publicationContext.current?.id!)
            }
          >
            <Text>Delete</Text>
          </Button>
        </Grid>
        <List>
          <ListItem>
            <Text color="black" variant="subsection">
              Articles: {publicationContext?.current?.articles.length}
            </Text>
          </ListItem>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Found by:
              </Text>
              {publicationContext?.current?.Crawler && (
                <Link
                  href={`/crawler/${publicationContext?.current?.Crawler.id}`}
                >
                  <Text
                    color="blue.700"
                    variant="subsection"
                    decoration="underline"
                  >
                    Crawler #{publicationContext?.current?.Crawler.id}
                  </Text>
                </Link>
              )}
            </Flex>
          </ListItem>
        </List>
      </Stack>
      <Grid
        templateColumns={"1fr"}
        overflowY="scroll"
        h="100%"
        alignItems={"center"}
        border="1px solid black"
      >
        {publicationContext?.current?.articles.map((article, idx) => (
          <Link href={`/article/${article.id}`} key={idx}>
            <GridItem
              border="1px solid white"
              h="50px"
              bg="green.500"
              paddingX="8px"
              paddingY="8px"
            >
              <Text variant="content">{article.name}</Text>
            </GridItem>
          </Link>
        ))}
      </Grid>
    </Grid>
  );
}
