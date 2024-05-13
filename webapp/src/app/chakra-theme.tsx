"use client";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { PropsWithChildren } from "react";

const theme = extendTheme({
	colors: {
		green: {
			1: "#78EB65",
			2: "#45C331"
		},
		red: {
			1: "#EB6565",
			2: "#C33131"
		},
		placeholder: "#555",
	},
	components: {
		Button: {
			defaultProps: {
				variant: "default",
				paddingX: "4px",
				paddingY: "4px"
			},
			variants: {
				default: {
					bg: "green.1",
					_hover: {
						bg: "green.2"
					},
					boxShadow: "md",
				},
				red: {
					bg: "red.1",
					_hover: {
						bg: "red.2"
					},
					boxShadow: "md",
				},
			}
		},
		Input: {
			defaultProps: {
				variant: "default",
			},
			variants: {
				default: {
					field: {
						boxShadow: "md",
						bg: "green.1",
						_placeholder: {
							color: "placeholder"
						}
					},
				}
			}
		},
		Select: {
			defaultProps: {
				variant: "default",
			},
			variants: {
				default: {
					field: {
						boxShadow: "md",
						bg: "green.1",
						_placeholder: {
							color: "placeholder"
						}
					},
				}
			}
		}
	},
	fonts: {
		body: "Roboto",
		heading: "Roboto"
	}
});

export function ThemeProviders({ children }: PropsWithChildren<{}>) {
	return <ChakraProvider theme={theme}>{children}</ChakraProvider>
}