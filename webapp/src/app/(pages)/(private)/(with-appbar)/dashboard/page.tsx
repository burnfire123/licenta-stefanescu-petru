import { StatisticsCard } from "@/app/components/StatisticsCard";
import { Card, Grid, Text } from "@chakra-ui/react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <Grid
      templateColumns={"1fr 1fr"}
      paddingX="32px"
      paddingY="32px"
      gap="16px"
    >
      <Card boxShadow={"xl"} alignItems={"center"} display={"flex"}>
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
            amount={42}
            description={"Publications"}
            url="/publications"
          />
          <StatisticsCard
            amount={42}
            description={"Articles"}
            url="/articles"
          />
          <StatisticsCard amount={42} description={"Filters"} url="/filters" />
          <StatisticsCard
            amount={42}
            description={"Crawlers"}
            url="/crawlers"
          />
        </Grid>
      </Card>
      <Card boxShadow={"xl"} alignItems={"center"} display={"flex"}>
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
            amount={42}
            description={"Training data"}
            url="/trainingData"
          />
          <StatisticsCard
            amount={42}
            description={"Learners"}
            url="/learners"
          />
        </Grid>
      </Card>
    </Grid>
  );
}
