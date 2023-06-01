export default interface IValidatorConstraints {
  [key: string]: {
    length?: {
      minimum?: number;
    };
    presence?: boolean;
  };
}
