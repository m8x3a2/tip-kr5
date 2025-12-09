 const requestLogger = (req, res, next) => {
    const date = new Date().toISOString();

    console.log(`[${date}] Запрос: ${req.method} ${req.url}`);
    next(); 
};

module.exports = requestLogger;