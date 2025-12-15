class Logger {
    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }

        this.logs = [];
        Logger.instance = this;
    }

    log(type, message) {
        const record = {
            type,
            message,
            date: new Date().toLocaleTimeString()
        };
        this.logs.push(record);
        console.log(`[${record.type}] ${record.date}: ${record.message}`);
    }

    getAll() {
        return this.logs;
    }
}

export default new Logger();
