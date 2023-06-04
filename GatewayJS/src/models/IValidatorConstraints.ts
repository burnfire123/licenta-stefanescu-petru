export default interface IValidatorConstraints {
  [key: string]: {
    length?: {
      minimum?: number;
    };
    presence?: boolean;
    type?: "array" | "integer" | "number" | "string" | "date" | "boolean";
    url?: boolean;
    inclusion?: string[];
  };
}
