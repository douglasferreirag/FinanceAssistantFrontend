import { AppException } from '../../base/app.exception.js';

export class PersonLoadException extends AppException {

    constructor(cause?: unknown) {

        super(
            'Não foi possível carregar as pessoas.',
            undefined,
            { cause }
        );

    }

}
