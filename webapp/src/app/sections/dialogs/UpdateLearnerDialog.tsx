"use client";
import { useLearner } from "@/app/providers/LearnerProvider";
import { joiSchema } from "@/dtos/UpdateLearnerDto";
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
  Switch,
  Spinner,
} from "@chakra-ui/react";
import { joiResolver } from "@hookform/resolvers/joi";
import { useForm } from "react-hook-form";

type DialogProps = {
  disclosure: ReturnType<typeof useDisclosure>;
};

type FormValuesType = {
  id: string;
  configs: {
    accepted_labels?: string;
    min_train_data_amount?: string;
  };
  active: boolean;
};

export default function UpdateLearnerDialog(props: DialogProps) {
  const { disclosure } = props;
  const learnerContext = useLearner();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<FormValuesType>({
    resolver: joiResolver(joiSchema),
    values: {
      id: learnerContext?.current?.id!,
      active: learnerContext?.current?.active!,
      configs: learnerContext?.current?.configs!,
    },
  });
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Update learner
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await learnerContext?.update({
              active: data.active,
              configs: data.configs,
              id: data.id,
            });
          })}
        >
          <Stack gap="16px" alignItems={"stretch"}>
            <ModalBody>
              <Stack gap="8px">
                <FormControl isInvalid={!!errors.active}>
                  <Switch defaultChecked={true} {...register("active")} />
                  <FormErrorMessage>
                    {errors.active?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <Text variant="section" color="black">
                  Behavior
                </Text>
                <FormControl
                  isInvalid={!!errors.configs?.min_train_data_amount}
                >
                  <Input
                    type="number"
                    placeholder="Minimum number of training data for this learner"
                    {...register("configs.min_train_data_amount")}
                  />
                  <FormErrorMessage>
                    {errors.configs?.accepted_labels?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.configs?.accepted_labels}>
                  <Input
                    type="number"
                    placeholder="Comma-separated labels that this learner accepts"
                    {...register("configs.accepted_labels")}
                  />
                  <FormErrorMessage>
                    {errors.configs?.accepted_labels?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
              </Stack>
            </ModalBody>
            <ModalFooter justifyContent={"space-between"}>
              <Button bg="green.500" _hover={{ bg: "green.600" }} type="submit">
                {learnerContext?.isLoading ? <Spinner /> : <Text>Update</Text>}
              </Button>
            </ModalFooter>
          </Stack>
        </form>
      </ModalContent>
    </Modal>
  );
}
