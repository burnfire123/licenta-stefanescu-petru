"use client";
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
} from "@chakra-ui/react";
import { joiResolver } from "@hookform/resolvers/joi";
import Joi from "joi";
import { useForm } from "react-hook-form";

type DialogProps = {
  disclosure: ReturnType<typeof useDisclosure>;
};

export default function PublicationDialog(props: DialogProps) {
  const { disclosure } = props;
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: joiResolver(joiSchema),
  });
  async function onSubmit(e) {}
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
                <Text>Create</Text>
              </Button>
            </ModalFooter>
          </Stack>
        </form>
      </ModalContent>
    </Modal>
  );
}
