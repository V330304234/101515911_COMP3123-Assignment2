import fs from 'fs';

function logger(req, res, next) {
    const start = Date.now();

    res.on('finish', () => {
        const logEntry = {
            time: new Date().toISOString(),
            method: req.method,
            path: req.originalUrl,
            status: res.statusCode,
            duration: Date.now() - start
        };

        fs.appendFile(
            'logs/app.log',
            JSON.stringify(logEntry) + '\n',
            (error) => {
                if (error) {
                    console.error('Could not write log:', error.message);
                }
            }
        );
    });

    next();
}

export default logger;
