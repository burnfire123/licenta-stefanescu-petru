import { Flex, Icon, Text } from "@chakra-ui/react";
import { MdSettings, MdStopCircle, MdOutlineVisibility } from "react-icons/md";

type StatusComponentProps = {
  active?: boolean;
};

function StatusIcon({ active }: StatusComponentProps) {
  if (!active) {
    return MdStopCircle;
  } else {
    return MdOutlineVisibility;
  }
}

export function CrawlerStatusComponent(props: StatusComponentProps) {
  const { active } = props;
  const icon = StatusIcon(props);
  const colors: Record<string, string> = {
    false: "red.500",
    true: "green.500",
  };
  const labels: Record<string, string> = {
    false: "Inactive",
    true: "Active",
  };
  const statusAsString = !!active ? "true" : "false";
  return (
    <Flex alignItems={"center"} gap="8px">
      <Icon
        as={icon}
        width="30px"
        height="30px"
        color={colors[statusAsString]}
      />
      <Text variant="content" color={colors[statusAsString]} fontWeight={"500"}>
        {labels[statusAsString]}
      </Text>
    </Flex>
  );
}
