import { AppException } from '../base/app.exception.js';

export class BadRequestException extends AppException {

    constructor(message = 'A requisição enviada é inválida.') {
        super(message, 400);
    }

}
