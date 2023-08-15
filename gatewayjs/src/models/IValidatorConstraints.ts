export default interface IValidatorConstraints {
  [key: string]: {
    length?: {
      minimum?: number;
      maximum?: number;
    };
    presence?: boolean;
    type?: "array" | "integer" | "number" | "string" | "date" | "boolean";
    url?: boolean;
    inclusion?: string[];
    format?: {
      pattern: string;
      flags?: string;
    };
  };
}
