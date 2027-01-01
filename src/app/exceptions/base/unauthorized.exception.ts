import { AppException } from '../base/app.exception.js';

export class UnauthorizedException extends AppException {

    constructor() {
        super('É necessário realizar a autenticação.', 401);
    }

}
