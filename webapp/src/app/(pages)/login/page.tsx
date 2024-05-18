"use client";
import {
  Button,
  Center,
  Flex,
  FormControl,
  FormErrorMessage,
  Input,
  Spinner,
} from "@chakra-ui/react";
import Joi from "joi";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
    setErrors({
      username: validationResult.error?.details[0].message,
      password: validationResult.error?.details[1].message,
    });
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    if (!validationResult.error) {
      router.push("/dashboard");
    }
  }
  return (
    <Center paddingY={"50px"}>
      <Flex
        border={"1px solid black"}
        boxShadow={"xl"}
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
              <Button type="submit">{isLoading ? <Spinner /> : "Login"}</Button>
            </FormControl>
          </Flex>
        </form>
      </Flex>
    </Center>
  );
}
