import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { AppException } from '../base/app.exception.js';
import { NetworkException } from '../global/network.exception.js';
import { BadRequestException } from '../base/bad-request.exception.js';
import { UnauthorizedException } from '../base/unauthorized.exception.js';
import { ForbiddenException } from '../base/forbidden.exception.js';
import { ResourceNotFoundException } from '../global/resource-not-found.exception.js';
import { RequestTimeoutException } from '../base/request-timeout.exception.js';
import { ConflictException } from '../base/conflict.exception.js';
import { ServerException } from '../global/server.exception.js';
import { UnexpectedException } from '../base/unexpected.exception.js';


@Injectable({
    providedIn: 'root'
})
export class ErrorHandlerService {

    handleError(error: unknown): AppException {

        if (error instanceof AppException) {
            return error;
        }

        if (error instanceof HttpErrorResponse) {

            switch (error.status) {

                case 0:
                    return new NetworkException();

                case 400:
                    return new BadRequestException();

                case 401:
                    return new UnauthorizedException();

                case 403:
                    return new ForbiddenException();

                case 404:
                    return new ResourceNotFoundException();

                case 408:
                case 504:
                    return new RequestTimeoutException();

                case 409:
                    return new ConflictException();

                default:

                    if (error.status >= 500) {
                        return new ServerException(error.status);
                    }

                    return new UnexpectedException();

            }

        }

        return new UnexpectedException();

    }

}
