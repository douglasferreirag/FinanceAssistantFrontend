import { AppException } from '../../base/app.exception.js';

export class GoalDeleteException extends AppException {

    constructor() {
        super('Não foi possível excluir a meta.');
    }

}
