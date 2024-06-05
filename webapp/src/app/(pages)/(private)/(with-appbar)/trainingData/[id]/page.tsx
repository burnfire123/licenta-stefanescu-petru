"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useTrainingData } from "@/app/providers/TrainingDataProvider";
import UpdateTrainingDataDialog from "@/app/sections/dialogs/UpdateTrainingDataDialog";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  List,
  ListItem,
  Spinner,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export default function TrainingDataPage() {
  const trainingDataContext = useTrainingData();
  const updateTrainingDataDisclosure = useDisclosure();
  const params = useParams<{ id: string }>();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    trainingDataContext?.findById(params.id);
  }, [authContext.token]);
  if (!trainingDataContext?.current) {
    return <Spinner color="black" />;
  }
  return (
    <Grid templateColumns={"1fr 1fr"} h="70vh">
      <Stack gap="16px">
        <UpdateTrainingDataDialog disclosure={updateTrainingDataDisclosure} />
        <Flex gap="32px" alignItems={"center"}>
          <Text color="black" variant="heading">
            {trainingDataContext?.current?.paragraph}
          </Text>
        </Flex>
        <Grid templateColumns={"1fr 1fr 1fr 1fr 1fr"} gap="8px">
          <Button
            leftIcon={<EditIcon color="white" />}
            onClick={() => updateTrainingDataDisclosure.onOpen()}
          >
            <Text>Update</Text>
          </Button>
          <Button
            leftIcon={<DeleteIcon color="white" />}
            onClick={() =>
              trainingDataContext?.delete(trainingDataContext.current?.id!)
            }
          >
            <Text>Delete</Text>
          </Button>
        </Grid>
        <List>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Source article:
              </Text>
              <Link
                href={`/article/${trainingDataContext.current.sourceArticle.id}`}
              >
                <Text
                  color="blue.700"
                  variant="subsection"
                  decoration={"underline"}
                >
                  {trainingDataContext.current.sourceArticle.name}
                </Text>
              </Link>
            </Flex>
          </ListItem>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Labels:{" "}
                {Object.entries(trainingDataContext.current.labels)
                  .map((entry) => entry.join(":"))
                  .join("; ")}
              </Text>
            </Flex>
          </ListItem>
        </List>
      </Stack>
    </Grid>
  );
}
