"use client";
import { Card, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useEffect, useState } from "react";

type StatisticsCardProps = {
  amount: number;
  description: string;
  url: string;
};

export function StatisticsCard(props: StatisticsCardProps) {
  const { amount, description, url } = props;
  const [shownAmount, setShownAmount] = useState<number>(0);
  useEffect(() => {
    let currentAmount = 0;
    const intervalId = setInterval(() => {
      currentAmount++;
      setShownAmount(currentAmount);
      if (currentAmount >= amount) {
        clearInterval(intervalId);
      }
    }, 30 / amount);
  }, []);
  return (
    <Link href={url}>
      <Card alignItems={"center"} boxShadow={"lg"} paddingY="8px" gap="8px">
        <Text variant="subsection" color="black">
          {description}
        </Text>
        <Flex
          bg="green.500"
          rounded="50%"
          w="64px"
          h="64px"
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Text variant="subheading">{shownAmount}</Text>
        </Flex>
      </Card>
    </Link>
  );
}
