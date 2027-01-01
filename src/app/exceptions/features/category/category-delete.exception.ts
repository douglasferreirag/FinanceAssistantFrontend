import { AppException } from '../../base/app.exception.js';

export class CategoryDeleteException extends AppException {

    constructor() {
        super('Não foi possível excluir a categoria.');
    }

}
