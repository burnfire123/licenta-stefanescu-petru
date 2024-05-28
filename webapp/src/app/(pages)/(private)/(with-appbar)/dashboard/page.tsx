"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import { useDashboard } from "@/app/providers/DashboardProvider";
import { StatisticsCard } from "@/app/sections/StatisticsCard";
import { Box, Card, Grid, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useEffect } from "react";

export default function DashboardPage() {
  const availablesPages = ["content", "training"];
  const dashboardContext = useDashboard();
  const authContext = useAuth();
  useEffect(() => {
    if (!authContext.token) {
      return;
    }
    async function fetchData() {
      await dashboardContext?.getStatistics();
    }
    fetchData();
  }, [authContext.token]);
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
            amount={dashboardContext?.statistics?.counts.publications}
            description={"Publications"}
            url="/publications"
          />
          <StatisticsCard
            amount={dashboardContext?.statistics?.counts.articles}
            description={"Articles"}
            url="/articles"
          />
          <StatisticsCard
            amount={dashboardContext?.statistics?.counts.contentFilters}
            description={"Filters"}
            url="/filters"
          />
          <StatisticsCard
            amount={dashboardContext?.statistics?.counts.crawlers}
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
        <Link href={"/learners"}>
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
            amount={dashboardContext?.statistics?.counts.trainingData}
            description={"Training data"}
            url="/trainingData"
          />
          <StatisticsCard
            amount={dashboardContext?.statistics?.counts.learners}
            description={"Learners"}
            url="/learners"
          />
        </Grid>
      </Card>
    </Grid>
  );
}
