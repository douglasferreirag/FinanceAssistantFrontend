import { AppException } from '../../base/app.exception.js';

export class ExpenseSaveException extends AppException {

    constructor() {
        super('Não foi possível cadastrar a despesa.');
    }

}
