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
import Link from "next/link";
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
        bg="green.600"
        justifyItems="end"
        paddingY="16px"
        paddingX="16px"
        alignItems="center"
        roundedBottom="16px"
        boxShadow={"lg"}
      >
        <Link href={"/dashboard"}>
          <Text variant="heading">CTP Virtual</Text>
        </Link>
        <Menu>
          <MenuButton
            boxShadow="md"
            bg="blue.500"
            color="white"
            as={Button}
            width={"150px"}
            rightIcon={<ChevronDownIcon />}
          >
            {username}
          </MenuButton>
          <MenuList>
            <MenuItem _hover={{ bg: "red.100" }} onClick={handleLogout}>
              Logout
            </MenuItem>
          </MenuList>
        </Menu>
      </Grid>
      {children}
    </Box>
  );
}
