export class Logger {
 
  static info(message: string) {
    console.log(`INFO: ${message}`);
  }
 
  static error(message: string, error?: unknown) {
    console.error(`ERROR: ${message}`);
 
    if (error) {
      console.error(error);
    }
  }
 
  static step(message: string) {
    console.log(` STEP: ${message}`);
  }
 
  static success(message: string) {
    console.log(`SUCCESS: ${message}`);
  }
 
  static warn(message: string) {
    console.warn(`WARNING: ${message}`);
  }
 
}