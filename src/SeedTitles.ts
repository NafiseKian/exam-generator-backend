import { TitleModel } from './models/TitleModel';

// Function to seed titles data
const seedTitles = async () => {
  try {
    const titles = [
      {
        titleid: 1,
        examtitle: 'YKS samples',
        createdby: 1,  
        created_at: new Date(),
        updated_at: new Date(),
      },
    ];

    for (const title of titles) {
      const existingTitle = await TitleModel.findOne({ where: { examtitle: title.examtitle } });
      if (!existingTitle) {
        await TitleModel.create(title);
      }
    }

    console.log('Titles seeded successfully.');
  } catch (error) {
    console.error('Error seeding titles:', error);
  }
};

export default seedTitles;
