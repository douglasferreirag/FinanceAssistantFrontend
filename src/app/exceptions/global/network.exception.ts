import { AppException } from '../base/app.exception.js';

export class NetworkException extends AppException {

    constructor() {
        super('Não foi possível estabelecer comunicação com o servidor.');
    }

}
