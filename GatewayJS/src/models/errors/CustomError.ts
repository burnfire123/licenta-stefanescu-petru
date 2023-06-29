export class CustomError {
    constructor(
        private name: string = '',
        private msg: string = '',
        private type: string = '',
        private additionalData: object = {}
    ) { }
}

export class CustomHTTPError extends CustomError {
    constructor(
        name: string = '',
        msg: string = '',
        type: string = '',
        additionalData: object = {},
        public HTTPCode: number
    ) {
        super(name, msg, type, additionalData);
    }
}