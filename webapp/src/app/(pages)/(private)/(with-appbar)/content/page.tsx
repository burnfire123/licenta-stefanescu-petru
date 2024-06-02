"use client";
import { useArticle } from "@/app/providers/ArticleProvider";
import { useAuth } from "@/app/providers/AuthProvider";
import { usePublication } from "@/app/providers/PublicationProvider";
import { joiSchema } from "@/dtos/SearchContentDto";
import { SearchIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  Grid,
  GridItem,
  Input,
  Select,
  Stack,
  Text,
} from "@chakra-ui/react";
import { joiResolver } from "@hookform/resolvers/joi";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Image } from "@chakra-ui/react";

export default function ContentPage() {
  const publicationContext = usePublication();
  const articleContext = useArticle();
  const authContext = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: joiResolver(joiSchema),
  });
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    async function fetchData() {
      await publicationContext?.getAll();
    }
    fetchData();
  }, [authContext.token]);
  return (
    <Grid templateColumns={"1fr 1fr"} gap="64px">
      <GridItem>
        <Stack alignItems={"stretch"} textAlign={"center"} w="full">
          <Text variant="subheading" color="black">
            Search content
          </Text>
          <form
            onSubmit={handleSubmit(async function (data, e) {
              e?.preventDefault();
              await articleContext?.searchContent({
                publicationId: data.publicationId,
                minimumNumberOfTrainingData: data.minimumNumberOfTrainingData,
                searchCriteria: data.searchCriteria,
                targetId: data.targetId,
              });
            })}
          >
            <Stack gap="8px">
              <FormControl isInvalid={!!errors.publicationId}>
                <Select
                  placeholder="Publication name"
                  {...register("publicationId")}
                >
                  {publicationContext?.list?.map((publication) => (
                    <option key={publication.id} value={publication.id}>
                      {publication.name}
                    </option>
                  ))}
                </Select>
                <FormErrorMessage>
                  {errors.publicationId?.message?.toString()}
                </FormErrorMessage>
              </FormControl>
              <FormControl isInvalid={!!errors.targetId}>
                <Select placeholder="Target" {...register("targetId")}></Select>
                <FormErrorMessage>
                  {errors.targetId?.message?.toString()}
                </FormErrorMessage>
              </FormControl>
              <FormControl isInvalid={!!errors.searchCriteria}>
                <Input
                  placeholder="Space-separated keywords"
                  {...register("searchCriteria")}
                />
                <FormErrorMessage>
                  {errors.searchCriteria?.message?.toString()}
                </FormErrorMessage>
              </FormControl>
              <FormControl isInvalid={!!errors.minimumNumberOfTrainingData}>
                <Input
                  placeholder="Minimum number of training data"
                  type="number"
                  {...register("minimumNumberOfTrainingData")}
                />
                <FormErrorMessage>
                  {errors.minimumNumberOfTrainingData?.message?.toString()}
                </FormErrorMessage>
              </FormControl>
              <FormControl>
                <Button type="submit" leftIcon={<SearchIcon color="white" />}>
                  <Text>Search</Text>
                </Button>
              </FormControl>
            </Stack>
          </form>
        </Stack>
      </GridItem>
      <GridItem h="70vh">
        <Flex
          flexDir={"column"}
          overflowY="scroll"
          h="100%"
          alignItems={"center"}
          border="1px solid black"
          boxShadow={"strong-green"}
        >
          {articleContext?.list?.map((article) => (
            <Flex
              key={article.id}
              w="full"
              bg="green.500"
              border="1px solid black"
              alignItems={"center"}
              gap="16px"
              padding="8px"
            >
              <Image
                src={
                  articleContext?.current?.publication.imageUrl ||
                  "/publication-not-found.png"
                }
                alt="Publication image"
                width={75}
                height={75}
                rounded="4px"
                boxShadow={"xl"}
              />
              {article.name}
            </Flex>
          ))}
        </Flex>
      </GridItem>
    </Grid>
  );
}
