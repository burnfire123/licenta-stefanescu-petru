export class CustomError {
    constructor(
        private name: string = '',
        private msg: string = '',
        private additionalData: object = {}
    ) { }
}

export class CustomHTTPError extends CustomError {
    constructor(
        name: string = '',
        msg: string = '',
        additionalData: object = {},
        public HTTPCode: number
    ) {
        super(name, msg, additionalData);
    }
}