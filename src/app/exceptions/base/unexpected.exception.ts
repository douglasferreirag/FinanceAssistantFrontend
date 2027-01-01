import { AppException } from '../base/app.exception.js';

export class UnexpectedException extends AppException {

    constructor() {
        super('Ocorreu um erro inesperado. Tente novamente.');
    }

}
