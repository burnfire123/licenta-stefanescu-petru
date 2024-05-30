"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useTrainingData } from "@/app/providers/TrainingDataProvider";
import CreateTrainingDataDialog from "@/app/sections/dialogs/CreateTrainingDataDialog";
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

export default function TrainingDataListPage() {
  const trainingDataContext = useTrainingData();
  const createTrainingDataDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    trainingDataContext?.getAll();
  }, [authContext.token]);
  if (!trainingDataContext || trainingDataContext.isLoading) {
    return <Spinner color="black" />;
  }
  return (
    <Stack>
      <CreateTrainingDataDialog disclosure={createTrainingDataDisclosure} />
      <Flex paddingY="16px" alignItems={"center"}>
        <Button
          leftIcon={<AddIcon color="white" />}
          onClick={() => createTrainingDataDisclosure.onOpen()}
        >
          <Text>Create</Text>
        </Button>
      </Flex>
      <Stack gap="16px">
        {trainingDataContext?.list?.length ? (
          trainingDataContext.list.map((trainingData, idx) => (
            <Link href={`/trainingData/${trainingData.id}`} key={idx}>
              <Grid
                h="100px"
                alignItems={"center"}
                boxShadow={"lg"}
                templateColumns={"1fr 1fr"}
                paddingX="16px"
              >
                <GridItem>
                  <Text color="black" variant="section">
                    {trainingData.paragraph}
                  </Text>
                </GridItem>
                <GridItem>
                  <Text color="black" variant="section">
                    {Object.keys(trainingData.labels).length} labels
                  </Text>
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
