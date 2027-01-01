import { AppException } from '../base/app.exception.js';

export class ConflictException extends AppException {

    constructor(message = 'A operação não pode ser realizada devido a um conflito.') {
        super(message, 409);
    }

}
