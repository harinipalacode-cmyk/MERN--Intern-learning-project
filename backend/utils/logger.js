import winston from "winston";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const logsDirectory = join(dirname(fileURLToPath(import.meta.url)), "../logs");

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        new winston.transports.File({
            filename: join(logsDirectory, "error.log"),
            level: "error"
        }),

        new winston.transports.File({
            filename: join(logsDirectory, "activity.log")
        })
    ]

});

export default logger;
