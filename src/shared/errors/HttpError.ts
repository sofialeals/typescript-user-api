export class HttpError extends Error {
    public readonly httpErrorStatusCode: number

    constructor(message: string, statusCode: number){
        super(message)
        this.httpErrorStatusCode = statusCode

        Object.setPrototypeOf(this, new.target.prototype)
    }
}