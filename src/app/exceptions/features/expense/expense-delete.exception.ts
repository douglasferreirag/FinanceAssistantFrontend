import { AppException } from '../../base/app.exception.js';

export class ExpenseDeleteException extends AppException {

    constructor() {
        super('Não foi possível excluir a despesa.');
    }

}
