"use client";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { PropsWithChildren } from "react";

const theme = extendTheme({
  colors: {
    placeholder: "#DDD",
    overlay: "rgba(128, 128, 128, 0.5)",
  },
  shadows: {
    "strong-green": "0 5px 10px rgba(50, 150, 50, 0.5)",
  },
  components: {
    Button: {
      defaultProps: {
        variant: "default",
        paddingX: "4px",
        paddingY: "4px",
      },
      variants: {
        default: {
          bg: "blue.500",
          _hover: {
            bg: "blue.600",
          },
          boxShadow: "md",
        },
        red: {
          bg: "red.500",
          _hover: {
            bg: "red.600",
          },
          boxShadow: "md",
        },
      },
    },
    Input: {
      defaultProps: {
        variant: "default",
      },
      variants: {
        default: {
          field: {
            boxShadow: "md",
            bg: "blue.500",
            color: "white",
            _placeholder: {
              color: "placeholder",
            },
          },
        },
      },
    },
    Textarea: {
      defaultProps: {
        variant: "default",
      },
      variants: {
        default: {
          boxShadow: "md",
          bg: "blue.500",
          color: "white",
          _placeholder: {
            color: "placeholder",
          },
        },
      },
    },
    Select: {
      defaultProps: {
        variant: "default",
      },
      variants: {
        default: {
          field: {
            boxShadow: "md",
            bg: "blue.500",
            _placeholder: {
              color: "placeholder",
            },
          },
        },
      },
    },
    Switch: {
      baseStyle: {
        boxShadow: "md",
        track: {
          bg: "gray.400",
          _checked: {
            bg: "yellow.400",
          },
        },
      },
    },
    Text: {
      baseStyle: {
        color: "white",
      },
      variants: {
        heading: {
          fontSize: "36px",
        },
        subheading: {
          fontSize: "28px",
        },
        section: {
          fontSize: "22px",
        },
        subsection: {
          fontSize: "18px",
        },
        content: {
          fontSize: "14px",
        },
      },
    },
  },
  fonts: {
    body: "Roboto",
    heading: "Roboto",
  },
});

export function ThemeProviders({ children }: PropsWithChildren<{}>) {
  return <ChakraProvider theme={theme}>{children}</ChakraProvider>;
}
