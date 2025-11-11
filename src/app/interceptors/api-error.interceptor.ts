import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';

import { ErrorService } from '../services/error.service';
import { ToastService } from '../services/toast.service';

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorService = inject(ErrorService);
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (req.method === 'GET' || req.method === 'get') {
        return throwError(() => error);
      }

      // Extract error message
      let errorMessage = 'An unexpected error occurred';

      if (error.error) {
        // Try to get message from error response
        if (typeof error.error === 'string') {
          errorMessage = error.error;
        } else if (error.error.message) {
          errorMessage = error.error.message;
        } else if (error.error.error) {
          errorMessage = error.error.error;
        } else if (error.error.title) {
          errorMessage = error.error.title;
        }
      } else if (error.message) {
        errorMessage = error.message;
      } else if (error.statusText) {
        errorMessage = error.statusText;
      }

      // Handle specific HTTP status codes
      switch (error.status) {
        case 400:
          errorMessage =
            errorMessage || 'Bad request. Please check your input.';
          break;
        case 401:
          errorMessage = errorMessage || 'Unauthorized. Please login again.';
          break;
        case 403:
          errorMessage =
            errorMessage ||
            'Forbidden. You do not have permission to perform this action.';
          break;
        case 404:
          errorMessage = errorMessage || 'Resource not found.';
          break;
        case 409:
          errorMessage =
            errorMessage || 'Conflict. The resource already exists.';
          break;
        case 422:
          errorMessage =
            errorMessage || 'Validation error. Please check your input.';
          break;
        case 500:
          errorMessage =
            errorMessage || 'Internal server error. Please try again later.';
          break;
        case 503:
          errorMessage =
            errorMessage || 'Service unavailable. Please try again later.';
          break;
        default:
          if (error.status >= 500) {
            errorMessage =
              errorMessage || 'Server error. Please try again later.';
          } else if (error.status >= 400) {
            errorMessage = errorMessage || 'Request failed. Please try again.';
          }
      }

      // Record error in error service
      errorService.add({
        time: Date.now(),
        status: error.status,
        url: error.url || req.url,
        method: req.method,
        message: errorMessage,
        detail: error.error,
      });

      // Show toast notification for all errors
      // For 401 errors, you may want to handle redirects separately in your auth service
      toastService.error(errorMessage);

      return throwError(() => error);
    })
  );
};
