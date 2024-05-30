"use client";
import { useArticle } from "@/app/providers/ArticleProvider";
import { useAuth } from "@/app/providers/AuthProvider";
import { usePublication } from "@/app/providers/PublicationProvider";
import { joiSchema } from "@/dtos/CreateArticleDto";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useDisclosure,
  Text,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  FormControl,
  Input,
  FormErrorMessage,
  Stack,
  Select,
  Spinner,
  Textarea,
} from "@chakra-ui/react";
import { joiResolver } from "@hookform/resolvers/joi";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

type DialogProps = {
  disclosure: ReturnType<typeof useDisclosure>;
};

export default function CreateArticleDialog(props: DialogProps) {
  const { disclosure } = props;
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: joiResolver(joiSchema),
  });
  const publicationContext = usePublication();
  const articleContext = useArticle();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    publicationContext?.getAll();
  }, [authContext.token]);
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Create article
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await articleContext?.create({
              content: data.content,
              name: data.title,
              publicationId: data.publicationId,
              url: data.url,
              description: data.description,
            });
          })}
        >
          <Stack gap="16px" alignItems={"stretch"}>
            <ModalBody>
              <Stack gap="8px">
                <FormControl isInvalid={!!errors.title}>
                  <Input placeholder="Title" {...register("title")} />
                  <FormErrorMessage>
                    {errors.title?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.description}>
                  <Input
                    placeholder="Description"
                    {...register("description")}
                  />
                  <FormErrorMessage>
                    {errors.description?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.url}>
                  <Input placeholder="URL" {...register("url")} />
                  <FormErrorMessage>
                    {errors.url?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.publicationId}>
                  <Select {...register("publicationId")}>
                    {publicationContext?.list ? (
                      publicationContext?.list.map((publication, idx) => (
                        <option value={publication.id} key={idx}>
                          {publication.name}
                        </option>
                      ))
                    ) : (
                      <Spinner />
                    )}
                  </Select>
                  <FormErrorMessage>
                    {errors.publicationId?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.content}>
                  <Textarea
                    placeholder="Article's content"
                    {...register("content")}
                  />
                  <FormErrorMessage>
                    {errors.content?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
              </Stack>
            </ModalBody>
            <ModalFooter justifyContent={"space-between"}>
              <Button bg="green.500" _hover={{ bg: "green.600" }} type="submit">
                {articleContext?.isLoading ? <Spinner /> : <Text>Create</Text>}
              </Button>
            </ModalFooter>
          </Stack>
        </form>
      </ModalContent>
    </Modal>
  );
}
