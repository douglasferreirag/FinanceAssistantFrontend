import { AppException } from '../../base/app.exception.js';

export class CategorySaveException extends AppException {

    constructor(cause?: unknown) {
        super(
            'Não foi possível cadastrar a categoria.',
            undefined,
            { cause }
        );
    }

}
