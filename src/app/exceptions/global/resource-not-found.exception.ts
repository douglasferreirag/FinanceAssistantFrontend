import { AppException } from '../base/app.exception.js';

export class ResourceNotFoundException extends AppException {

    constructor(message = 'O recurso solicitado não foi encontrado.') {
        super(message, 404);
    }

}
