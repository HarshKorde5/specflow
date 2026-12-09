export const errorHandler = (err, req, res, next) => {
    if(res.headersSent){
        return next(err);
    }


    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";


    //MongoDB duplicate-key error
    if(err.code === 11000){
        statusCode = 409;
        message = "A record with this value already exists";
    }

    //Invalid MongoDB ObjectId
    if(err.name === "CastError"){
        statusCode = 400;
        message = "Invalid resource ID";
    }

    //Mongoose schema validation
    if(err.name === "ValidationError"){
        statusCode = 409;
        message = err.message;
    }

    if(statusCode >= 500){
        console.log(err);
        message = "Intenal Server Error";
    }

    res.status(statusCode).json({
        success: false,
        message,
    });



};