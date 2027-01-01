import { AppException } from '../../base/app.exception.js';

export class PersonSaveException extends AppException {

    constructor() {
        super('Não foi possível cadastrar a pessoa.');
    }

}
