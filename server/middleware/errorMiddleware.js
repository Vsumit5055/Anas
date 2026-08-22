const notFound = (req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route not found."
    });
};

const errorHandler = (err, req, res, next) => {
    console.error("Global API error:", err);

    // Malformed JSON body sent to express.json()
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        Object.prototype.hasOwnProperty.call(err, "body")
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON payload."
        });
    }

    const statusCode =
        Number.isInteger(err.statusCode) && err.statusCode >= 400
            ? err.statusCode
            : Number.isInteger(err.status) && err.status >= 400
                ? err.status
                : 500;

    if (statusCode >= 500) {
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }

    return res.status(statusCode).json({
        success: false,
        message: err.message || "Request failed."
    });
};

module.exports = {
    notFound,
    errorHandler
};
