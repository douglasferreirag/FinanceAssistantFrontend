import { AppException } from '../../base/app.exception.js';

export class CategoryUpdateException extends AppException {

    constructor() {
        super('Não foi possível atualizar a categoria.');
    }

}
