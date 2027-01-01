import { AppException } from '../../base/app.exception.js';

export class ExpenseUpdateException extends AppException {

    constructor() {
        super('Não foi possível atualizar a despesa.');
    }

}
