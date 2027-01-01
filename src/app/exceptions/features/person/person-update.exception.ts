import { AppException } from '../../base/app.exception.js';

export class PersonUpdateException extends AppException {

    constructor() {
        super('Não foi possível atualizar a pessoa.');
    }

}
