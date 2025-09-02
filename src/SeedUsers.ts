import { UserModel } from './models/UserModel'; 

// Function to seed user data
const seedUsers = async () => {
  try {
    const users = [
      {
        userid: 1,  
        username: 'Nafise',
        password: 'nafise123', 
        role: 'admin',  
        created_at: new Date(),
      },
      {
        userid: 2,
        username: 'Jeries',
        password: 'jeries123', 
        role: 'admin',  
        created_at: new Date(),
      },
      {
        userid: 3,
        username: 'Ibrahim',
        password: 'ibrahim123',  
        role: 'admin', 
        created_at: new Date(),
      },
      {
        userid: 4,
        username: 'Student',
        password: 'student123',  
        role: 'student',  
        created_at: new Date(),
      },
      {
        username : 'ProfFadi',
        password : '12345',
        role : 'admin' ,
        created_at : new Date(),
      },
      {
        username : 'DrZohre',
        password : '12345',
        role : 'admin' ,
        created_at : new Date(),
      }                                          
    ];

    // Insert users if they don't already exist
    for (const user of users) {
      const existingUser = await UserModel.findOne({ where: { username: user.username } });
      if (!existingUser) {
        await UserModel.create(user);
      }
    }

    console.log('Users seeded successfully.');
  } catch (error) {
    console.error('Error seeding users:', error);
  }
};

export default seedUsers;
