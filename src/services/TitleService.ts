import { Service } from 'typedi';
import { TitleModel } from '../models/TitleModel';
import { HTTPException } from '../exceptions/HTTPException';
import { CreateTitleInterface, UpdateTitleInterface } from '../interfaces/TitleInterface';

@Service()
export class TitleService {
  // Find all titles
  public async findAllTitles(): Promise<TitleModel[]> {
    console.log("Title Service :: find all titles is called");
    return await TitleModel.findAll({
      attributes: ['titleid', 'examtitle', 'createdby'],
    });
  }

  // Find title by ID
  public async findTitleById(titleId: number): Promise<TitleModel> {
    const title = await TitleModel.findByPk(titleId);
    if (!title) throw new HTTPException(404, 'Title Not Found');
    return title;
  }

  // Create a new title
  public async createTitle(titleData: CreateTitleInterface): Promise<TitleModel> {
    return await TitleModel.create(titleData);
  }

  // Update title by ID
  public async updateTitleById(titleId: number, titleData: UpdateTitleInterface): Promise<TitleModel> {
    const title = await TitleModel.findByPk(titleId);
    if (!title) throw new HTTPException(404, 'Title Not Found');

    await TitleModel.update(titleData, { where: { titleid: titleId } });

    const updatedTitle = await TitleModel.findByPk(titleId);
    if (!updatedTitle) throw new HTTPException(404, 'Title Not Found After Update');

    return updatedTitle;
  }

  // Delete title by ID
  public async deleteTitleById(titleId: number): Promise<TitleModel> {
    const title = await TitleModel.findByPk(titleId);
    if (!title) throw new HTTPException(404, 'Title Not Found');

    await TitleModel.destroy({ where: { titleid: titleId } });
    return title;
  }
}
