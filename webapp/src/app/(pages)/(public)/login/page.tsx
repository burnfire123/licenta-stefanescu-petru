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
import Joi from "joi";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const loginJoiSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

export default function LoginPage() {
  const [errors, setErrors] = useState<
    Partial<{
      username: string;
      password: string;
    }>
  >({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const authData = useAuth();
  const router = useRouter();
  async function handleLogin(event: any) {
    event.preventDefault();
    setIsLoading(true);
    const loginData = {
      username: event.target.username.value,
      password: event.target.password.value,
    };
    const validationResult = loginJoiSchema.validate(loginData, {
      abortEarly: false,
    });
    if (validationResult.error) {
      setErrors({
        username: validationResult.error?.details[0].message,
        password: validationResult.error?.details[1].message,
      });
      setIsLoading(false);
    } else {
      await new Promise((resolve) => setTimeout(resolve, 500));
      if (!validationResult.error) {
        authData!.login(loginData.username, loginData.password);
      }
    }
  }
  useEffect(() => {
    if (authData!.username) {
      router.push("/dashboard");
    }
  }, [authData]);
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
        <form onSubmit={handleLogin}>
          <Flex direction={"column"} gap="16px" justifyContent={"center"}>
            <FormControl isInvalid={!!errors.username}>
              <Input placeholder="Username" name="username" />
              <FormErrorMessage>{errors.username}</FormErrorMessage>
            </FormControl>
            <FormControl isInvalid={!!errors.password}>
              <Input placeholder="Password" type="password" name="password" />
              <FormErrorMessage>{errors.password}</FormErrorMessage>
            </FormControl>
            <FormControl justifyContent={"center"} display={"flex"}>
              <Button type="submit" isDisabled={isLoading}>
                {isLoading ? <Spinner color="white" /> : <Text>Login</Text>}
              </Button>
            </FormControl>
          </Flex>
        </form>
      </Flex>
    </Center>
  );
}
