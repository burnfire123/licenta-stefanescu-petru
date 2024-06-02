"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useCrawler } from "@/app/providers/CrawlerProvider";
import { CrawlerStatusComponent } from "@/app/sections/CrawlerStatusComponent";
import UpdateCrawlerDialog from "@/app/sections/dialogs/UpdateCrawlerDialog";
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

export default function CrawlerPage() {
  const crawlerContext = useCrawler();
  const params = useParams<{ id: string }>();
  const updateCrawlerDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    crawlerContext?.findById(params.id);
  }, [authContext.token]);
  if (!crawlerContext?.current) {
    return <Spinner color="black" />;
  }
  return (
    <Grid templateColumns={"1fr 1fr"} h="70vh">
      <Stack gap="16px">
        <UpdateCrawlerDialog disclosure={updateCrawlerDisclosure} />
        <Flex gap="32px" alignItems={"center"}>
          <Text color="black" variant="heading">
            Crawler {crawlerContext?.current?.id}
          </Text>
        </Flex>
        <Grid templateColumns={"1fr 1fr 1fr 1fr 1fr"} gap="8px">
          <Button
            leftIcon={<EditIcon color="white" />}
            onClick={() => updateCrawlerDisclosure.onOpen()}
          >
            <Text>Update</Text>
          </Button>
          <Button
            leftIcon={<DeleteIcon color="white" />}
            onClick={() => crawlerContext?.delete(crawlerContext.current?.id!)}
          >
            <Text>Delete</Text>
          </Button>
        </Grid>
        <List>
          <ListItem>
            <Link href={`/user/${crawlerContext?.current?.user.id}`}>
              <Flex gap="8px">
                <Text color="black" variant="subsection">
                  Created by:{" "}
                </Text>
                <Text
                  color="blue.700"
                  variant="subsection"
                  decoration={"underline"}
                >
                  {crawlerContext?.current?.user.firstName}{" "}
                  {crawlerContext?.current?.user.lastName} (
                  {crawlerContext?.current?.user.username})
                </Text>
              </Flex>
            </Link>
          </ListItem>
          <ListItem>
            <Text color="black" variant="subsection">
              Found publications: {crawlerContext?.current?.publications.length}
            </Text>
          </ListItem>
          <ListItem>
            <Text color="black" variant="subsection">
              Type: {crawlerContext?.current?.type}
            </Text>
          </ListItem>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Status:
              </Text>
              <CrawlerStatusComponent
                active={crawlerContext?.current?.active}
              />
            </Flex>
          </ListItem>
          <Stack paddingTop="16px">
            <Text variant="section" color="black">
              Behavior
            </Text>
            {Object.entries(crawlerContext?.current?.configs!).map(
              ([key, value]) => (
                <Text color="black" variant="content" key={key}>
                  {key}: {value instanceof Array ? value.join(", ") : value}
                </Text>
              )
            )}
          </Stack>
        </List>
      </Stack>
      <Grid
        templateColumns={"1fr"}
        overflowY="scroll"
        h="100%"
        alignItems={"center"}
        border="1px solid black"
      >
        {crawlerContext?.current?.publications.map((publication, idx) => (
          <Link href={`/publication/${publication.id}`} key={idx}>
            <GridItem
              border="1px solid white"
              min-h="50px"
              bg="green.500"
              paddingX="8px"
              paddingY="8px"
            >
              <Flex gap="8px" alignItems={"center"}>
                <Image
                  width="48px"
                  height="48px"
                  src={publication.imageUrl || "/publication-not-found.png"}
                  alt="Publication image"
                />
                <Text variant="content">{publication.name}</Text>
              </Flex>
            </GridItem>
          </Link>
        ))}
      </Grid>
    </Grid>
  );
}
