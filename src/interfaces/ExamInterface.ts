  // Interface for Exam attributes
  export interface ExamAttributes {
    examid: number;
    titleid: number;
    examdata: string;
    created_at: Date;
  }
  
  // Interface for creating a new Exam (examid and created_at are optional)
  export interface CreateExamInterface extends Omit<ExamAttributes, 'examid' | 'created_at'> {}
  
  // Interface for updating an Exam (all fields optional except for examid)
  export interface UpdateExamInterface extends Partial<Omit<ExamAttributes, 'examid'>> {}
  