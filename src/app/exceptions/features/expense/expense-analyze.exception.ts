import { AppException } from '../../base/app.exception.js';

export class ExpenseAnalyzeException extends AppException {

    constructor(cause?: unknown) {

        super(
            'Não foi possível realizar a análise financeira.',
            undefined,
            { cause }
        );

    }

}
