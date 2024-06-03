"use client";
import { useArticle } from "@/app/providers/ArticleProvider";
import { useAuth } from "@/app/providers/AuthProvider";
import { useTrainingData } from "@/app/providers/TrainingDataProvider";
import { joiSchema } from "@/dtos/UpdateTrainingDataDto";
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
import { useEffect } from "react";
import { useForm } from "react-hook-form";

type DialogProps = {
  disclosure: ReturnType<typeof useDisclosure>;
};

type FormValuesType = {
  id: string;
  articleId: string;
  paragraph: string;
  labels: string;
};

export default function UpdateTrainingDataDialog(props: DialogProps) {
  const { disclosure } = props;
  const trainingDataContext = useTrainingData();
  const articleContext = useArticle();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<FormValuesType>({
    resolver: joiResolver(joiSchema),
    values: {
      id: trainingDataContext?.current?.id!,
      articleId: trainingDataContext?.current?.sourceArticle.id!,
      labels: Object.entries(trainingDataContext?.current?.labels!)
        .map(([name, value]) => `${name}:${value}`)
        .join(","),
      paragraph: trainingDataContext?.current?.paragraph!,
    },
  });
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    articleContext?.getAll();
  }, [authContext.token]);
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Update training data
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await trainingDataContext?.update({
              articleId: data.articleId,
              labels: Object.fromEntries(
                data.labels
                  .replace(" ", "")
                  .split(",")
                  .map((label) => label.split(":"))
              ),
              paragraph: data.paragraph,
              id: data.id,
            });
          })}
        >
          <Stack gap="16px" alignItems={"stretch"}>
            <ModalBody>
              <Stack gap="8px">
                <FormControl isInvalid={!!errors.articleId}>
                  <Select {...register("articleId")}>
                    {articleContext?.list?.map((article, idx) => (
                      <option value={article.id} key={idx}>
                        [{article.publication.name}] {article.name}
                      </option>
                    ))}
                  </Select>
                  <FormErrorMessage>
                    {errors.articleId?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.paragraph}>
                  <Input placeholder="Paragraph" {...register("paragraph")} />
                  <FormErrorMessage>
                    {errors.paragraph?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.labels}>
                  <Input
                    placeholder="happy:1, sad:0, suspicious:-0.1"
                    {...register("labels")}
                  />
                  <FormErrorMessage>
                    {errors.labels?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
              </Stack>
            </ModalBody>
            <ModalFooter justifyContent={"space-between"}>
              <Button bg="green.500" _hover={{ bg: "green.600" }} type="submit">
                {trainingDataContext?.isLoading ? (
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
