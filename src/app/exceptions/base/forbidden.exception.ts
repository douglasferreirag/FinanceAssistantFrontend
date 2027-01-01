import { AppException } from '../base/app.exception.js';

export class ForbiddenException extends AppException {

    constructor() {
        super('Você não possui permissão para realizar esta operação.', 403);
    }

}
