// Interface for Title attributes
export interface TitleAttributes {
    titleid: number;
    examtitle: string;
    createdby: number;
  }
  
  // Interface for creating a new Title (titleid is optional)
  export interface CreateTitleInterface extends Omit<TitleAttributes, 'titleid'> {}
  
  // Interface for updating a Title (all fields optional except for titleid)
  export interface UpdateTitleInterface extends Partial<Omit<TitleAttributes, 'titleid'>> {}
  