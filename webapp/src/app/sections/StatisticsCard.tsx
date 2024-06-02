"use client";
import { Card, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useEffect, useState } from "react";

type StatisticsCardProps = {
  amount?: number;
  description: string;
  url: string;
};

export function StatisticsCard(props: StatisticsCardProps) {
  const { amount, description, url } = props;
  const [shownAmount, setShownAmount] = useState<number>(0);
  useEffect(() => {
    if (!amount) {
      return;
    }
    let currentAmount = 0;
    const intervalId = setInterval(() => {
      let step = 1;
      if (amount >= 1000) {
        step = 200;
      } else if (amount >= 100) {
        step = 20;
      } else if (amount >= 10) {
        step = 5;
      }
      currentAmount += step;
      setShownAmount(currentAmount);
      if (currentAmount >= amount) {
        setShownAmount(amount);
        clearInterval(intervalId);
      }
    }, 50);
    return () => clearInterval(intervalId);
  }, [amount]);
  return (
    <Link href={url}>
      <Card alignItems={"center"} boxShadow={"lg"} paddingY="8px" gap="8px">
        <Text variant="subsection" color="black">
          {description}
        </Text>
        <Flex
          w="64px"
          h="64px"
          justifyContent={"center"}
          alignItems={"center"}
          boxShadow={"strong-green"}
          bg="transparent"
          rounded="8px"
        >
          <Text variant="subheading" color="black">
            {amount || amount === 0
              ? Intl.NumberFormat("en", { notation: "compact" }).format(
                  shownAmount
                )
              : "--"}
          </Text>
        </Flex>
      </Card>
    </Link>
  );
}
