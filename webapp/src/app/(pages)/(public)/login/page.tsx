"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import {
  Button,
  Center,
  Flex,
  FormControl,
  FormErrorMessage,
  Input,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { joiSchema } from "@/dtos/LoginDto";

export default function LoginPage() {
  const authContext = useAuth();
  const router = useRouter();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: joiResolver(joiSchema),
  });
  useEffect(() => {
    if (authContext!.username) {
      router.push("/dashboard");
    }
  }, [authContext]);
  return (
    <Center paddingY={"50px"}>
      <Flex
        boxShadow={"2xl"}
        rounded="8px"
        minW={"50%"}
        justifyContent={"center"}
        paddingY="64px"
        paddingX="148px"
        direction="column"
      >
        <form
          onSubmit={handleSubmit(async function (values, e) {
            e?.preventDefault();
            const loginData = {
              username: values.username as string,
              password: values.password as string,
            };
            await new Promise((resolve) => setTimeout(resolve, 500));
            await authContext!.login(loginData.username, loginData.password);
          })}
        >
          <Flex direction={"column"} gap="16px" justifyContent={"center"}>
            <FormControl isInvalid={!!errors.username}>
              <Input placeholder="Username" {...register("username")} />
              <FormErrorMessage>
                {errors.username?.message?.toString()}
              </FormErrorMessage>
            </FormControl>
            <FormControl isInvalid={!!errors.password}>
              <Input
                placeholder="Password"
                type="password"
                {...register("password")}
              />
              <FormErrorMessage>
                {errors.password?.message?.toString()}
              </FormErrorMessage>
            </FormControl>
            <FormControl justifyContent={"center"} display={"flex"}>
              <Button type="submit" isDisabled={authContext?.isLoading}>
                {authContext?.isLoading ? (
                  <Spinner color="white" />
                ) : (
                  <Text>Login</Text>
                )}
              </Button>
            </FormControl>
          </Flex>
        </form>
      </Flex>
    </Center>
  );
}
