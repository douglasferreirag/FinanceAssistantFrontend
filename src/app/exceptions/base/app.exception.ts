export abstract class AppException extends Error {

    constructor(
        message: string,
        public readonly status?: number,
        options?: ErrorOptions
    ) {
        super(message, options);

        this.name = this.constructor.name;
    }

}
