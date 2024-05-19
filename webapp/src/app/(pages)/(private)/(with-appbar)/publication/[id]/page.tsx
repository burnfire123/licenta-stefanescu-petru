"use client";
import { usePublication } from "@/app/providers/PublicationProvider";
import { Flex, Image, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export default function PublicationPage() {
  const publicationContext = usePublication();
  const params = useParams<{ id: string }>();
  useEffect(() => {
    publicationContext?.findById(params.id);
  }, []);
  return (
    <Stack gap="16px">
      <Flex gap="32px" alignItems={"center"}>
        <Image
          src={publicationContext?.current?.imageUrl}
          alt="Publication image"
          width="200px"
          height="200px"
          boxShadow={"xl"}
        />
        <Stack gap="32px">
          <Text color="black" variant="heading">
            {publicationContext?.current?.name}
          </Text>
          <Link href={publicationContext?.current?.url! || ""}>
            <Text color="blue.700" variant="section">
              {publicationContext?.current?.url!}
            </Text>
          </Link>
        </Stack>
      </Flex>
      <Flex w="full">
        <Text variant="content" color="black">
          {publicationContext?.current?.description}
        </Text>
      </Flex>
    </Stack>
  );
}
