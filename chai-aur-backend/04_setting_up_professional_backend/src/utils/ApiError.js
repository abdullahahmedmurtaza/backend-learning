// Gives a standard for API Errors, for consistency.
class ApiError extends Error {
    constructor(
        statusCode, 
        message = "Something went wrong", //This message is usually discouraged but okay as a default.
        errors = [],
        stack = ""
    ){
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
        this.message = message;
        this.success = false;

        if(stack)
            this.stack = stack;
        else Error.captureStackTrace(this, this.constructor);
    }
}

export default ApiError;