"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useCrawler } from "@/app/providers/CrawlerProvider";
import { usePublication } from "@/app/providers/PublicationProvider";
import { joiSchema } from "@/dtos/CreatePublicationDto";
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
} from "@chakra-ui/react";
import { joiResolver } from "@hookform/resolvers/joi";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

type DialogProps = {
  disclosure: ReturnType<typeof useDisclosure>;
};

export default function CreatePublicationDialog(props: DialogProps) {
  const { disclosure } = props;
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: joiResolver(joiSchema),
  });
  const crawlerContext = useCrawler();
  const publicationContext = usePublication();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    crawlerContext?.getAll();
  }, [authContext.token]);
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Create publication
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await publicationContext?.create({
              crawlerId: data.crawlerId,
              name: data.title,
              url: data.url,
              description: data.description,
              imageUrl: data.imageUrl,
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
                <FormControl isInvalid={!!errors.crawlerId}>
                  <Select {...register("crawlerId")}>
                    {crawlerContext?.list ? (
                      crawlerContext?.list.map((crawler, idx) => (
                        <option value={crawler.id} key={idx}>
                          {crawler.id}
                        </option>
                      ))
                    ) : (
                      <Spinner />
                    )}
                  </Select>
                  <FormErrorMessage>
                    {errors.crawlerId?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.imageUrl}>
                  <Input placeholder="Image URL" {...register("imageUrl")} />
                  <FormErrorMessage>
                    {errors.imageUrl?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
              </Stack>
            </ModalBody>
            <ModalFooter justifyContent={"space-between"}>
              <Button bg="green.500" _hover={{ bg: "green.600" }} type="submit">
                {publicationContext?.isLoading ? (
                  <Spinner />
                ) : (
                  <Text>Create</Text>
                )}
              </Button>
            </ModalFooter>
          </Stack>
        </form>
      </ModalContent>
    </Modal>
  );
}
