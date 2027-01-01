import { AppException } from '../../base/app.exception.js';

export class GoalLoadException extends AppException {

    constructor() {
        super('Não foi possível carregar as metas.');
    }

}
