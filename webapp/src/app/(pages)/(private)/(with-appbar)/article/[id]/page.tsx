"use client";
import { useArticle } from "@/app/providers/ArticleProvider";
import { useAuth } from "@/app/providers/AuthProvider";
import UpdateArticleDialog from "@/app/sections/dialogs/UpdateArticleDialog";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  GridItem,
  Image,
  List,
  ListItem,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export default function ArticlePage() {
  const articleContext = useArticle();
  const params = useParams<{ id: string }>();
  const updateArticleDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    articleContext?.findById(params.id);
  }, [authContext.token]);
  return (
    <Grid templateColumns={"1fr 1fr"} h="70vh">
      <Stack gap="16px">
        <UpdateArticleDialog disclosure={updateArticleDisclosure} />
        <Flex gap="32px" alignItems={"center"}>
          <Image
            src={
              articleContext?.current?.publication.imageUrl ||
              "/publication-not-found.png"
            }
            alt="Publication image"
            width="150px"
            height="150px"
            boxShadow={"xl"}
          />
          <Stack gap="32px">
            <Text color="black" variant="heading">
              {articleContext?.current?.name}
            </Text>
            <Link href={articleContext?.current?.url! || ""}>
              <Text color="blue.700" variant="section">
                {articleContext?.current?.url!}
              </Text>
            </Link>
          </Stack>
        </Flex>
        <Text variant="content" color="black">
          {articleContext?.current?.description}
        </Text>
        <Grid templateColumns={"1fr 1fr 1fr 1fr 1fr"} gap="8px">
          <Button
            leftIcon={<EditIcon color="white" />}
            onClick={() => updateArticleDisclosure.onOpen()}
          >
            <Text>Update</Text>
          </Button>
          <Button
            leftIcon={<DeleteIcon color="white" />}
            onClick={() => articleContext?.delete(articleContext.current?.id!)}
          >
            <Text>Delete</Text>
          </Button>
        </Grid>
        <List>
          <ListItem>
            <Text color="black" variant="subsection">
              Sentences: {articleContext?.current?.sentencesCount}
            </Text>
          </ListItem>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Publication:
              </Text>
              <Link
                href={`/publication/${articleContext?.current?.publication.id}`}
              >
                <Text
                  color="blue.700"
                  variant="subsection"
                  decoration="underline"
                >
                  {articleContext?.current?.publication.name}
                </Text>
              </Link>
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
        {articleContext?.current?.content.map((content, idx) => (
          <GridItem
            border="1px solid white"
            h="50px"
            bg="green.500"
            paddingX="8px"
            paddingY="8px"
            key={idx}
          >
            <Text variant="content">{content}</Text>
          </GridItem>
        ))}
      </Grid>
    </Grid>
  );
}
