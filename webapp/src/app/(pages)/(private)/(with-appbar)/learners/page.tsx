"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useLearner } from "@/app/providers/LearnerProvider";
import { LearnerStatusComponent } from "@/app/sections/LearnerStatusComponent";
import { AddIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  GridItem,
  Spinner,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Link from "next/link";
import { useEffect } from "react";

export default function LearnersPage() {
  const learnersContext = useLearner();
  const createLearnerDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    learnersContext?.getAll();
  }, [authContext.token]);
  if (!learnersContext || learnersContext.isLoading) {
    return <Spinner color="black" />;
  }
  return (
    <Stack>
      <Flex paddingY="16px" alignItems={"center"}>
        <Button
          leftIcon={<AddIcon color="white" />}
          onClick={() => createLearnerDisclosure.onOpen()}
        >
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {learnersContext?.list?.length ? (
          learnersContext.list.map((learner, idx) => (
            <Link href={`/learner/${learner.id}`} key={idx}>
              <Grid
                h="100px"
                alignItems={"center"}
                boxShadow={"lg"}
                templateColumns={"1fr 1fr"}
                paddingX="16px"
              >
                <GridItem>
                  <Text color="black" variant="section">
                    {learner.id}
                  </Text>
                </GridItem>
                <GridItem>
                  <LearnerStatusComponent status={learner.status} />
                </GridItem>
              </Grid>
            </Link>
          ))
        ) : (
          <Text color="black" w="full" textAlign={"center"}>
            No results.
          </Text>
        )}
      </Stack>
    </Stack>
  );
}
