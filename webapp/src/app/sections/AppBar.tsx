"use client";
import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Grid,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react";
import { PropsWithChildren } from "react";

type AppBarProps = PropsWithChildren<{
  username: string;
  handleLogout(): Promise<void>;
}>;

export default function AppBar(props: AppBarProps) {
  const { children, username, handleLogout } = props;
  return (
    <Box>
      <Grid
        templateColumns={"auto auto"}
        bg="appGreen.100"
        justifyItems="end"
        paddingY="16px"
        paddingX="16px"
        alignItems="center"
        roundedBottom="16px"
        boxShadow={"lg"}
      >
        <Text variant="heading">CTP Virtual</Text>
        <Menu>
          <MenuButton as={Button} rightIcon={<ChevronDownIcon />}>
            {username}
          </MenuButton>
          <MenuList>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </MenuList>
        </Menu>
      </Grid>
      {children}
    </Box>
  );
}
