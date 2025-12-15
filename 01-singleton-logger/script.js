import loggerA from "./Logger.js";
import loggerB from "./Logger.js";

loggerA.log("INFO", "Application started");
loggerB.log("ERROR", "Test error");

console.log("Same instance:", loggerA === loggerB);
