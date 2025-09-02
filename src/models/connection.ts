import { Sequelize } from 'sequelize';
import fs from 'fs';
import path from 'path';
import { UserModel , initUserModel , userInstance } from './UserModel';
import { ExamModel , initExamModel , examInstance } from './ExamsModel';
import { TitleModel , initTitleModel , titleInstance } from './TitleModel';
import { GradeModel , initGradeModel , gradeInstance } from './GradesModel';
import seedTitles from '../SeedTitles';
import seedUsers from '../SeedUsers';
import { SessionTokenModel ,initSessionTokenModel , sessionTokenInstance} from './SessionToken';
import seedExams from '../SeedExams';
import { adminUsageInstance, AdminUsuageModel, initAdminUsuageModel } from './AdminUsageModel';
import { AdminExamsInstance, AdminExamsModel, initAdminExamsModel } from './AdminExams';


// Load database configuration from config file
const configPath = path.resolve(__dirname, '../config/config.json');
const rawConfig = fs.readFileSync(configPath, 'utf-8');
const config = JSON.parse(rawConfig);

const sequelize = new Sequelize(
  config.development.database, // e.g., "exam"
  config.development.username, // e.g., "root"
  config.development.password, // e.g., "root123"
  {
    host: 'mysql', // Use Docker service name
    port: 3306, // MySQL default port
    dialect: 'mysql',
    logging: false,
  }
);



// Function to connect to the database
const connect = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (err) {
    console.error('Unable to connect to the database:', err);
  }
};

connect();

// Define the database interface with model instances
interface Database {
  Sequelize: typeof Sequelize;
  sequelize: Sequelize;
  user : userInstance ; 
  session_token : sessionTokenInstance;
  title : titleInstance ;
  exam : examInstance ;
  grade : gradeInstance ;
  admin_usuage : adminUsageInstance ;
  admin_exams : AdminExamsInstance ;
}

// Initialize all models and assign them to the db object
const db: Database = {
  Sequelize,
  sequelize,
  user : UserModel ,
  session_token : SessionTokenModel , 
  title : TitleModel , 
  exam : ExamModel , 
  grade : GradeModel ,
  admin_usuage : AdminUsuageModel ,
  admin_exams : AdminExamsModel 
};

// Initialize models and associations
const initializeModels = () => {
  initUserModel(sequelize);
  initSessionTokenModel(sequelize); 
  initTitleModel(sequelize);
  initExamModel(sequelize );
  initGradeModel(sequelize);
  initAdminUsuageModel(sequelize);
  initAdminExamsModel(sequelize);

  GradeModel.belongsTo(ExamModel, { foreignKey: 'examid', as: 'exam' });
  ExamModel.hasMany(GradeModel, { foreignKey: 'examid', as: 'grades' });
};

// Call the model initialization function
initializeModels();

// Initialize associations between models
//initAssociations();

// Sync all models with the database, altering tables to match the models
sequelize.sync({ alter: true })
  .then(async () => {
    console.log('Database & tables created or updated!');
    await seedUsers();
    await seedTitles();
    await seedExams();

  })
  .catch(error => {
    console.error('Error creating database:', error);
  });

export default db;