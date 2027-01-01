import { AppException } from '../../base/app.exception.js';

export class PersonDeleteException extends AppException {

    constructor() {
        super('Não foi possível excluir a pessoa.');
    }

}
