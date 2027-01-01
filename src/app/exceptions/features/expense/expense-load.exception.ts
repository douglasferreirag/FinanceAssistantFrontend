import { AppException } from '../../base/app.exception.js';

export class ExpenseLoadException extends AppException {

    constructor() {
        super('Não foi possível carregar as despesas.');
    }

}
