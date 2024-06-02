"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useContentFilter } from "@/app/providers/ContentFilterProvider";
import UpdateContentFilterDialog from "@/app/sections/dialogs/UpdateContentFilterDialog";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  GridItem,
  Image,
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

export default function ContentFilterPage() {
  const contentFilterContext = useContentFilter();
  const params = useParams<{ id: string }>();
  const updateContentFilterDisclosure = useDisclosure();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    contentFilterContext?.findById(params.id);
  }, [authContext.token]);
  if (!contentFilterContext?.current) {
    return <Spinner color="black" />;
  }
  return (
    <Grid templateColumns={"1fr 1fr"} h="70vh">
      <Stack gap="16px">
        <UpdateContentFilterDialog disclosure={updateContentFilterDisclosure} />
        <Flex gap="32px" alignItems={"center"}>
          <Text color="black" variant="heading">
            {contentFilterContext?.current?.name ||
              contentFilterContext?.current?.id}
          </Text>
        </Flex>
        <Grid templateColumns={"1fr 1fr 1fr 1fr 1fr"} gap="8px">
          <Button
            leftIcon={<EditIcon color="white" />}
            onClick={() => updateContentFilterDisclosure.onOpen()}
          >
            <Text>Update</Text>
          </Button>
          <Button
            leftIcon={<DeleteIcon color="white" />}
            onClick={() =>
              contentFilterContext?.delete(contentFilterContext.current?.id!)
            }
          >
            <Text>Delete</Text>
          </Button>
        </Grid>
        <List>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Type: {contentFilterContext.current.type}
              </Text>
            </Flex>
          </ListItem>
          <ListItem>
            <Flex gap="8px">
              <Text color="black" variant="subsection">
                Action on match: {contentFilterContext.current.matchAction}
              </Text>
            </Flex>
          </ListItem>
          <ListItem>
            <Text color="black" variant="subsection">
              What it filters: {contentFilterContext.current.value}
            </Text>
          </ListItem>
          <ListItem>
            <Text color="black" variant="subsection">
              Filtered sentences: {contentFilterContext.current.usageCounter}
            </Text>
          </ListItem>
        </List>
      </Stack>
    </Grid>
  );
}
