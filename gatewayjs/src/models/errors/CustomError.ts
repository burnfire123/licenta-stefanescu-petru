export class CustomError {
  constructor(
    private name: string = "",
    private msg: string = "",
    private additionalData: object = {},
  ) {}
}
