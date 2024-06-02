"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useLearner } from "@/app/providers/LearnerProvider";
import { CrawlerStatusComponent } from "@/app/sections/CrawlerStatusComponent";
import UpdateLearnerDialog from "@/app/sections/dialogs/UpdateLearnerDialog";
import { LearnerStatusComponent } from "@/app/sections/LearnerStatusComponent";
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

export default function LearnerPage() {
  const learnerContext = useLearner();
  const updateLearnerDisclosure = useDisclosure();
  const params = useParams<{ id: string }>();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    learnerContext?.findById(params.id);
  }, [authContext.token]);
  if (!learnerContext?.current) {
    return <Spinner color="black" />;
  }
  return (
    <Grid templateColumns={"1fr 1fr"} h="70vh">
      <Stack gap="16px">
        <UpdateLearnerDialog disclosure={updateLearnerDisclosure} />
        <Flex gap="32px" alignItems={"center"}>
          <Text color="black" variant="heading">
            Learner {learnerContext?.current?.id}
          </Text>
        </Flex>
        <Grid templateColumns={"1fr 1fr 1fr 1fr 1fr"} gap="8px">
          <Button
            leftIcon={<EditIcon color="white" />}
            onClick={() => updateLearnerDisclosure.onOpen()}
          >
            <Text>Update</Text>
          </Button>
          <Button
            leftIcon={<DeleteIcon color="white" />}
            onClick={() => learnerContext?.delete(learnerContext.current?.id!)}
          >
            <Text>Delete</Text>
          </Button>
        </Grid>
        <List>
          <ListItem>
            <Link href={`/user/${learnerContext?.current?.user.id}`}>
              <Flex gap="8px">
                <Text color="black" variant="subsection">
                  Created by:{" "}
                </Text>
                <Text
                  color="blue.700"
                  variant="subsection"
                  decoration={"underline"}
                >
                  {learnerContext?.current?.user.firstName}{" "}
                  {learnerContext?.current?.user.lastName} (
                  {learnerContext?.current?.user.username})
                </Text>
              </Flex>
            </Link>
          </ListItem>
          <ListItem>
            <CrawlerStatusComponent active={learnerContext?.current?.active} />
          </ListItem>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Status:
              </Text>
              <LearnerStatusComponent
                status={learnerContext?.current?.status}
              />
            </Flex>
          </ListItem>
          <Stack paddingTop="16px">
            <Text variant="section" color="black">
              Behavior
            </Text>
            {Object.entries(learnerContext?.current?.configs!).map(
              ([key, value]) => (
                <Text color="black" variant="content" key={key}>
                  {key}: {value instanceof Array ? value.join(", ") : value}
                </Text>
              )
            )}
          </Stack>
        </List>
      </Stack>
    </Grid>
  );
}
