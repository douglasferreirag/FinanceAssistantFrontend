import { AppException } from '../base/app.exception.js';

export class ServerException extends AppException {

    constructor(status: number) {
        super('Ocorreu um erro interno no servidor.', status);
    }

}
