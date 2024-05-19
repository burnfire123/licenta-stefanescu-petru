"use client";
import { StatisticsCard } from "@/app/sections/StatisticsCard";
import DashboardService from "@/services/DashboardService";
import { Box, Card, Grid, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [statistics, setStatistics] = useState<{
    publicationsCount: number;
    articlesCount: number;
    contentFiltersCount: number;
    crawlersCount: number;
    trainingDataCount: number;
    learnersCount: number;
  }>();
  const availablesPages = ["content", "training"];
  useEffect(() => {
    async function fetchData() {
      setStatistics(await DashboardService.getDashboardStatistics());
    }
    fetchData();
  }, []);
  return (
    <Grid templateColumns={"1fr 1fr"} gap="16px">
      <Card boxShadow={"xl"} alignItems={"center"} display={"flex"}>
        {!availablesPages.find((page) => page === "content") && (
          <Box
            position={"absolute"}
            w="full"
            h="full"
            bg="overlay"
            zIndex={50}
            rounded="8px"
          ></Box>
        )}
        <Link href={"/content"}>
          <Text variant="section" color="black" decoration={"underline"}>
            Content
          </Text>
        </Link>
        <Grid
          templateColumns={"1fr 1fr"}
          w="full"
          paddingX="64px"
          paddingY="32px"
          gap="16px"
        >
          <StatisticsCard
            amount={statistics?.publicationsCount}
            description={"Publications"}
            url="/publications"
          />
          <StatisticsCard
            amount={statistics?.articlesCount}
            description={"Articles"}
            url="/articles"
          />
          <StatisticsCard
            amount={statistics?.contentFiltersCount}
            description={"Filters"}
            url="/filters"
          />
          <StatisticsCard
            amount={statistics?.crawlersCount}
            description={"Crawlers"}
            url="/crawlers"
          />
        </Grid>
      </Card>
      <Card boxShadow={"xl"} alignItems={"center"} display={"flex"}>
        {!availablesPages.find((page) => page === "training") && (
          <Box
            position={"absolute"}
            w="full"
            h="full"
            bg="overlay"
            zIndex={50}
            rounded="8px"
          ></Box>
        )}
        <Link href={"/training"}>
          <Text variant="section" color="black" decoration={"underline"}>
            Training
          </Text>
        </Link>
        <Grid
          templateColumns={"1fr 1fr"}
          w="full"
          paddingX="64px"
          paddingY="32px"
          gap="16px"
        >
          <StatisticsCard
            amount={statistics?.trainingDataCount}
            description={"Training data"}
            url="/trainingData"
          />
          <StatisticsCard
            amount={statistics?.learnersCount}
            description={"Learners"}
            url="/learners"
          />
        </Grid>
      </Card>
    </Grid>
  );
}
