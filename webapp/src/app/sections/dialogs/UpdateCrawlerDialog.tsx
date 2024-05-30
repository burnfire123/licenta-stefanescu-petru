"use client";
import { useCrawler } from "@/app/providers/CrawlerProvider";
import { joiSchema } from "@/dtos/UpdateCrawlerDto";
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
    delay_time_ms?: string;
    url_blacklist?: string;
  };
  type: string;
  active: boolean;
};

export default function UpdateCrawlerDialog(props: DialogProps) {
  const { disclosure } = props;
  const crawlerContext = useCrawler();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<FormValuesType>({
    resolver: joiResolver(joiSchema),
    values: {
      id: crawlerContext?.current?.id!,
      active: crawlerContext?.current?.active!,
      configs: crawlerContext?.current?.configs!,
      type: crawlerContext?.current?.type!,
    },
  });
  return (
    <Modal isOpen={disclosure.isOpen} onClose={disclosure.onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text variant="subheading" color="black">
            Update crawler
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <form
          onSubmit={handleSubmit(async function (data, e) {
            e?.preventDefault();
            await crawlerContext?.update({
              id: data.id,
              type: data.type,
              active: data.active,
              configs: data.configs,
            });
          })}
        >
          <Stack gap="16px" alignItems={"stretch"}>
            <ModalBody>
              <Stack gap="8px">
                <FormControl isInvalid={!!errors.type}>
                  <Input placeholder="Type" {...register("type")} />
                  <FormErrorMessage>
                    {errors.type?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.active}>
                  <Switch defaultChecked={true} {...register("active")} />
                  <FormErrorMessage>
                    {errors.active?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <Text variant="section" color="black">
                  Behavior
                </Text>
                <FormControl isInvalid={!!errors.configs?.delay_time_ms}>
                  <Input
                    type="number"
                    placeholder="Delay between each page visit in ms"
                    {...register("configs.delay_time_ms")}
                  />
                  <FormErrorMessage>
                    {errors.configs?.delay_time_ms?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={!!errors.configs?.url_blacklist}>
                  <Input
                    type="number"
                    placeholder="Comma-separated url fragments that make it invalid (ex: #comments)"
                    {...register("configs.url_blacklist")}
                  />
                  <FormErrorMessage>
                    {errors.configs?.url_blacklist?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
              </Stack>
            </ModalBody>
            <ModalFooter justifyContent={"space-between"}>
              <Button bg="green.500" _hover={{ bg: "green.600" }} type="submit">
                {crawlerContext?.isLoading ? <Spinner /> : <Text>Update</Text>}
              </Button>
            </ModalFooter>
          </Stack>
        </form>
      </ModalContent>
    </Modal>
  );
}
