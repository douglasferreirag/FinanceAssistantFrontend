import { AppException } from '../../base/app.exception.js';

export class CategoryLoadException extends AppException {

    constructor() {
        super('Não foi possível carregar as categorias.');
    }

}
