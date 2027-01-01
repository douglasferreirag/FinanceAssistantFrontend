import { AppException } from '../../base/app.exception.js';

export class GoalSaveException extends AppException {

    constructor() {
        super('Não foi possível cadastrar a meta.');
    }

}
