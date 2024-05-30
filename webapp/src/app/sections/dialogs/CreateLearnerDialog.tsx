"use client";
import { useLearner } from "@/app/providers/LearnerProvider";
import { joiSchema } from "@/dtos/CreateLearnerDto";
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
  configs: {
    accepted_labels: string;
    min_train_data_amount: string;
  };
  active: boolean;
};

export default function CreateLearnerDialog(props: DialogProps) {
  const { disclosure } = props;
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<FormValuesType>({
    resolver: joiResolver(joiSchema),
  });
  const learnerContext = useLearner();
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Create learner
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await learnerContext?.create({
              active: data.active,
              configs: data.configs,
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
                {learnerContext?.isLoading ? <Spinner /> : <Text>Create</Text>}
              </Button>
            </ModalFooter>
          </Stack>
        </form>
      </ModalContent>
    </Modal>
  );
}
