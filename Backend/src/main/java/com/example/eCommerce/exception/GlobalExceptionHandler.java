package com.example.eCommerce.exception;

import com.example.eCommerce.UserInfo.DTO.ApiError;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> handleRunTimeException(RuntimeException e) {
        return ResponseEntity.
                status(HttpStatus.INTERNAL_SERVER_ERROR).
                body(e.getMessage());
    }

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<String> handleBadRequestException(BadRequestException e) {
        return ResponseEntity.
                status(HttpStatus.BAD_REQUEST).
                body(e.getMessage());
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<String> handleResourceNotFoundException(ResourceNotFoundException e) {
        return ResponseEntity.
                status(HttpStatus.NOT_FOUND).
                body(e.getMessage());
    }

    @ExceptionHandler(ResourceAlreadyExistsException.class)
    public ResponseEntity<String> handleResourceAlreadyExistsException(ResourceAlreadyExistsException e) {
        return ResponseEntity.
                status(HttpStatus.CONFLICT).
                body(e.getMessage());
    }

    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<String> handleUnauthorizedException(UnauthorizedException e) {
        return ResponseEntity.
                status(HttpStatus.UNAUTHORIZED).
                body(e.getMessage());
    }

    @ExceptionHandler(AccountPendingDeletionException.class)
    public ResponseEntity<ApiError> handleAccountPendingDeletion(
            AccountPendingDeletionException e) {

        ApiError error = new ApiError(
                "ACCOUNT_PENDING_DELETION",
                e.getMessage()
        );

        return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleGenericException(Exception e) {
        return ResponseEntity.
                status(HttpStatus.INTERNAL_SERVER_ERROR).
                body("Something went wrong. Please try again later");
    }

}
