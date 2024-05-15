"use client";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { PropsWithChildren } from "react";

const theme = extendTheme({
	colors: {
		appGreen: {
			100: "#78EB65",
			200: "#45C331"
		},
		appRed: {
			100: "#EB6565",
			200: "#C33131"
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
					bg: "appGreen.100",
					_hover: {
						bg: "appGreen.200"
					},
					boxShadow: "md",
				},
				red: {
					bg: "appRed.100",
					_hover: {
						bg: "appRed.200"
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
						bg: "appGreen.100",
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
						bg: "appGreen.100",
						_placeholder: {
							color: "placeholder"
						}
					},
				}
			}
		},
		Switch: {
			baseStyle: {
				track: {
					bg: "appGreen.100",
				},
				_checked: {
					track: {
						bg: "appRed.100"
					}
				}
			}
		},
		Text: {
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