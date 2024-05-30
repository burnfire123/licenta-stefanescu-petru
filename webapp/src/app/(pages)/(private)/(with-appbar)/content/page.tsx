"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { usePublication } from "@/app/providers/PublicationProvider";
import { SearchIcon } from "@chakra-ui/icons";
import {
  Button,
  FormControl,
  Grid,
  GridItem,
  Input,
  Select,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function ContentPage() {
  const publicationContext = usePublication();
  const authContext = useAuth();
  const { register } = useForm({});
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    async function fetchData() {
      await publicationContext?.getAll();
    }
    fetchData();
  }, [authContext.token]);
  return (
    <Grid templateColumns={"1fr 1fr"} gap="64px">
      <GridItem>
        <Stack alignItems={"stretch"} textAlign={"center"} w="full">
          <Text variant="subheading" color="black">
            Search content
          </Text>
          <form>
            <Stack gap="8px">
              <FormControl>
                <Select placeholder="Publication name">
                  {publicationContext?.list?.map((publication) => (
                    <option key={publication.id} value={publication.id}>
                      {publication.name}
                    </option>
                  ))}
                </Select>
              </FormControl>
              <FormControl>
                <Select placeholder="Target"></Select>
              </FormControl>
              <FormControl>
                <Input placeholder="Space-separated keywords" />
              </FormControl>
              <FormControl>
                <Input
                  placeholder="Minimum number of training data"
                  type="number"
                />
              </FormControl>
              <FormControl>
                <Button type="submit" leftIcon={<SearchIcon color="white" />}>
                  <Text>Search</Text>
                </Button>
              </FormControl>
            </Stack>
          </form>
        </Stack>
      </GridItem>
      <GridItem h="70vh">
        <Grid
          templateColumns={"1fr"}
          overflowY="scroll"
          h="100%"
          alignItems={"center"}
          border="1px solid black"
          boxShadow={"strong-green"}
        ></Grid>
      </GridItem>
    </Grid>
  );
}
