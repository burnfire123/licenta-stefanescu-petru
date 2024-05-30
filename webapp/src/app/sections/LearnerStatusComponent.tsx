import { LearnerStatus } from "@/models/Learner";
import { Flex, Icon, Text } from "@chakra-ui/react";
import {
  MdHourglassTop,
  MdPauseCircleOutline,
  MdSettings,
  MdStopCircle,
} from "react-icons/md";

type StatusComponentProps = {
  status: LearnerStatus;
};

function StatusIcon({ status }: StatusComponentProps) {
  if (status === "offline") {
    return MdStopCircle;
  } else if (status === "idle") {
    return MdPauseCircleOutline;
  } else if (status === "waiting_train_data") {
    return MdHourglassTop;
  } else if (status === "training") {
    return MdSettings;
  }
}

export function LearnerStatusComponent(props: StatusComponentProps) {
  const { status } = props;
  const icon = StatusIcon(props);
  const colors: Record<LearnerStatus, string> = {
    offline: "red.500",
    idle: "blue.500",
    training: "green.500",
    waiting_train_data: "yellow.500",
  };
  const labels: Record<LearnerStatus, string> = {
    offline: "Offline",
    idle: "Idle",
    training: "Training",
    waiting_train_data: "Waiting for more training data",
  };
  return (
    <Flex alignItems={"center"} gap="8px">
      <Icon as={icon} width="30px" height="30px" color={colors[status]} />
      <Text variant="content" color={colors[status]} fontWeight={"500"}>
        {labels[status]}
      </Text>
    </Flex>
  );
}
