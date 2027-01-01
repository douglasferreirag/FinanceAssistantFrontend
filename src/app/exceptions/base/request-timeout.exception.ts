import { AppException } from '../base/app.exception.js';

export class RequestTimeoutException extends AppException {

    constructor() {
        super('A requisição demorou muito para responder.', 408);
    }

}
