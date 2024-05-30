"use client";
import { useContentFilter } from "@/app/providers/ContentFilterProvider";
import { joiSchema } from "@/dtos/UpdateContentFilterDto";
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
import { useForm } from "react-hook-form";

type DialogProps = {
  disclosure: ReturnType<typeof useDisclosure>;
};

export default function UpdateContentFilterDialog(props: DialogProps) {
  const { disclosure } = props;
  const contentFilterContext = useContentFilter();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: joiResolver(joiSchema),
    values: {
      id: contentFilterContext?.current?.id!,
      matchAction: contentFilterContext?.current?.matchAction!,
      type: contentFilterContext?.current?.type!,
      value: contentFilterContext?.current?.value!,
      name: contentFilterContext?.current?.name!,
    },
  });
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Update content filter
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await contentFilterContext?.update({
              id: data.id,
              matchAction: data.matchAction,
              type: data.type,
              value: data.value,
              name: data.name,
            });
          })}
        >
          <Stack gap="16px" alignItems={"stretch"}>
            <ModalBody>
              <Stack gap="8px">
                <FormControl isInvalid={!!errors.name}>
                  <Input placeholder="Name" {...register("name")} />
                  <FormErrorMessage>
                    {errors.name?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.type}>
                  <Select placeholder="Type" {...register("type")}>
                    <option value="exact">Exact</option>
                    <option value="regex">Regex</option>
                  </Select>
                  <FormErrorMessage>
                    {errors.type?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.matchAction}>
                  <Select
                    placeholder="What to do on content match?"
                    {...register("matchAction")}
                  >
                    <option value="delete">Delete</option>
                    <option value="reject">Reject</option>
                  </Select>
                  <FormErrorMessage>
                    {errors.matchAction?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.value}>
                  <Input placeholder="Value" {...register("value")} />
                  <FormErrorMessage>
                    {errors.value?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
              </Stack>
            </ModalBody>
            <ModalFooter justifyContent={"space-between"}>
              <Button bg="green.500" _hover={{ bg: "green.600" }} type="submit">
                {contentFilterContext?.isLoading ? (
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
