import { AppException } from '../../base/app.exception.js';

export class GoalUpdateException extends AppException {

    constructor() {
        super('Não foi possível atualizar a meta.');
    }

}
