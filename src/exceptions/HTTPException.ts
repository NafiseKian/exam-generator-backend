export class HTTPException extends Error {
    public status: number;
    public message: string;
  
    constructor(status: number, message: string) {
      super(message);
      this.status = status;
      this.message = message;
  
      // Ensure the name of this error is HTTPException
      Object.setPrototypeOf(this, HTTPException.prototype);
    }
  }
  