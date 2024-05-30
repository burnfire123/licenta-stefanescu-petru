"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useCrawler } from "@/app/providers/CrawlerProvider";
import { usePublication } from "@/app/providers/PublicationProvider";
import { joiSchema } from "@/dtos/UpdatePublicationDto";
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

export default function UpdatePublicationDialog(props: DialogProps) {
  const { disclosure } = props;
  const crawlerContext = useCrawler();
  const publicationContext = usePublication();
  const authContext = useAuth();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: joiResolver(joiSchema),
    values: {
      id: publicationContext?.current?.id!,
      title: publicationContext?.current?.name!,
      crawlerId: publicationContext?.current?.Crawler?.id!,
      url: publicationContext?.current?.url!,
      description: publicationContext?.current?.description || "",
      imageUrl: publicationContext?.current?.imageUrl,
    },
  });
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    async function fetchData() {
      await crawlerContext?.getAll();
    }
    fetchData();
  }, [authContext.token]);
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Update publication {publicationContext?.current?.name}
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await publicationContext?.update({
              id: data.id,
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
                  <Text>Update</Text>
                )}
              </Button>
            </ModalFooter>
          </Stack>
        </form>
      </ModalContent>
    </Modal>
  );
}
