// Interface for User attributes
export interface UserAttributes {
    userid: number;
    username: string;
    role: string;
    created_at: Date;
    password: string;
  }
  
  // Interface for creating a new User (userid and created_at are optional)
  export interface CreateUserInterface extends Omit<UserAttributes, 'userid' | 'created_at'> {}
  
  // Interface for updating a User (all fields optional except for userid)
  export interface UpdateUserInterface extends Partial<Omit<UserAttributes, 'userid'>> {}
  


  export interface logInUserInterface {
    userName: string;
    password: string;
  }
  
  