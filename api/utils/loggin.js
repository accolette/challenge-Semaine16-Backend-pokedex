import * as fs from "node:fs";

export function writeToLog(logMessage = "LOG") {
  const currentDate = new Date().toISOString();
  try {
    fs.appendFileSync("log", `[${currentDate}] ${logMessage}\n`);
  } catch (error) {
    console.error(error);
  }
}
