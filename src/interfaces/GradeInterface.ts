// Interface for Grade attributes
export interface GradeAttributes {
    gradeid: number;
    userid: number;
    examid: number;
    score: object;
  }
  
  // Interface for creating a new Grade (gradeid is optional)
  export interface CreateGradeInterface extends Omit<GradeAttributes, 'gradeid'> {}
  
  // Interface for updating a Grade (all fields optional except for gradeid)
  export interface UpdateGradeInterface extends Partial<Omit<GradeAttributes, 'gradeid'>> {}
  