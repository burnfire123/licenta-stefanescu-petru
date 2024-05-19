import { Box } from "@chakra-ui/react";

type StatusComponentProps = {
  active?: boolean;
};

export function StatusComponent(props: StatusComponentProps) {
  const { active } = props;
  if (active) {
    return (
      <Box width="25px" height="25px" bg="green.700" borderRadius={"50%"}></Box>
    );
  }
  return <Box width="25px" height="25px" bg="red.500"></Box>;
}
