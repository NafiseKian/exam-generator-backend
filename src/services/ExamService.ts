import { Service } from 'typedi';
import { ExamModel } from '../models/ExamsModel';
import { HTTPException } from '../exceptions/HTTPException';
import { CreateExamInterface, UpdateExamInterface } from '../interfaces/ExamInterface';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import { Op } from 'sequelize';
import { GradeModel } from '../models/GradesModel';
import { AdminExamsModel } from '../models/AdminExams';
import { AdminUsuageModel } from '../models/AdminUsageModel';

@Service()
export class ExamService 
{
  // Find all exams
  public async findAllExams(): Promise<ExamModel[]> {
    return await ExamModel.findAll({
      attributes: ['examid', 'titleid', 'examdata', 'created_at'],
    });
  }

  // Find exam by ID
  public async findExamById(examId: number): Promise<ExamModel> {
    const exam = await ExamModel.findByPk(examId);
    if (!exam) throw new HTTPException(404, 'Exam Not Found');
    return exam;
  }

  // Create a new exam
  public async createExam(examData: CreateExamInterface): Promise<ExamModel> {
    return await ExamModel.create(examData);
  }

  // Update exam by ID
  public async updateExamById(examId: number, examData: UpdateExamInterface): Promise<ExamModel> {
    const exam = await ExamModel.findByPk(examId);
    if (!exam) throw new HTTPException(404, 'Exam Not Found');

    await ExamModel.update(examData, { where: { examid: examId } });

    const updatedExam = await ExamModel.findByPk(examId);
    if (!updatedExam) throw new HTTPException(404, 'Exam Not Found After Update');

    return updatedExam;
  }

  // Delete exam by ID
  public async deleteExamById(examId: number): Promise<void> {

    console.log("exam services : delete exam by id is called");

    const exam = await ExamModel.findByPk(examId);
    if (!exam) throw new HTTPException(404, 'Exam Not Found');

    await AdminUsuageModel.destroy({where :{examid : examId}});

    await AdminExamsModel.destroy({where :{examid : examId}});
    console.log("admin exam model destroy ");

    await GradeModel.destroy({where :{examid : examId}});
    console.log("grade model exams destroyed");

    await ExamModel.destroy({ where: { examid: examId } });
    console.log("exam model exam destryoed ");
  
  }


  public async generateExamWithGraphPreview(
    apiKey: string,
    formData: any,
    sendUpdate: (update: { status: string; progress?: string; timestamp: string }) => void
  ): Promise<any> {
    console.log('generateExamWithGraphPreview function called');
  
    try {
      // Initial progress update
      sendUpdate({ status: 'Preparing request', timestamp: new Date().toISOString() });
  
      const requestBody = {
        model: "gpt-4-turbo",
        messages: [
          {
            role: "system",
            content:
              `You are an AI system tasked with generating high-quality exam questions in strict compliance with JSON formatting. Ensure all JSON output is valid and structured exactly as requested. Any Python code included for image generation must be simple, valid, and executable.Ensure the response adheres to these JSON rules:
              1. The JSON must represent an object or array.
              2. All keys must be strings enclosed in double quotes ("key").
              3. All strings must be enclosed in double quotes. Escape special characters using a backslash:
                 - Use \\ for backslash, \" for double quotes, \\n for newlines, etc.
              4. Arrays should contain valid JSON values (e.g., strings, numbers, objects, arrays, true, false, null) and must not have trailing commas.
              5. No trailing commas are allowed in objects or arrays.
              6. Numbers must not have leading zeros unless the value is exactly zero, and must not be enclosed in quotes.
              7. Boolean values and null must not be quoted (e.g., "true" is invalid, true is valid).
              8. Avoid invalid characters or unescaped sequences. Use UTF-8 encoding.
              9. Properly close all braces and brackets. JSON must be well-formed and free of truncation issues.
              10. Avoid using imports in Python code that refer to a photo or external file in the response.
              11. Python code provided for visuals must be a single-line string and syntactically correct.
        
              Validate the JSON response before sending it to ensure it adheres to these rules. Do not include extraneous characters like code fences (\`\`\`) or formatting issues. If the response exceeds the token limit, prioritize completing the JSON structure over verbosity.`
          },
          {
            role: "user",
            content: `Create an exam for the subject "${formData.examName}" in this language "${formData.language}" with the following specifications:
                - ${formData.numMultipleChoice} multiple-choice questions
                - ${formData.numFillInTheBlanks} fill-in-the-blank questions
                - ${formData.numTrueFalse} true/false questions
                - ${formData.numofclasicquestion} open-ended questions
                - ${formData.numofvisual} this means in previous question use ${formData.numofvisual} visual content (e.g., graph, bar chart, or shape)
                
                Example content for difficulty level reference only:\n\n${formData.fileContent}\n\n
  
                **IMPORTANT**:
                - The output must be valid JSON in the following format:
                {
                    "questions": [
                        {
                            "question": "string",
                            "options": ["option1", "option2", "option3", "option4"],
                            "answer": "correct answer",
                            "image": "string (Python code for image generation, you are forbidden to include file paths or external references in the code)"
                        }
                    ]
                }
                - Every question must be complete and well-structured.
                - Visual questions must include valid and simple Python code for generating the image.
                - Images must be a part of question body not as an answer to the question.
                - Return only the JSON output. Do not include any explanatory text.`
          }
        ],
        max_tokens: 1000,
        temperature: 0.3,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0
      };
  
      console.log("setting update");
      sendUpdate({ status: 'Requesting data from GPT API', timestamp: new Date().toISOString() });
  
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });
  
      const result = await response.json();
      //console.log(`Full API Response: ${JSON.stringify(result)}`);
  
      if (!response.ok) {
        console.log(`API Error: ${result.error?.message || 'Unknown error'}`);
        throw new Error(`Error generating exam: ${result.error?.message || 'Unknown error'}`);
      }
  
      if (!result.choices || result.choices.length === 0) {
        throw new Error('No choices returned from OpenAI API');
      }
  
      console.log("setting update 2");
      sendUpdate({ status: 'Processing GPT response', timestamp: new Date().toISOString() });
  
      const examContent = result.choices[0]?.message?.content;
      //console.log(`Exam content received: ${examContent}`);
      if (!examContent) {
        throw new Error('Invalid response structure: missing content in choices');
      }
  
      const parsedContent = JSON.parse(examContent);
  
      for (const question of parsedContent.questions) {
        if (question.image) {
          try {
            sendUpdate({
              status: `Generating image for question: ${question.question}`,
              progress: 'Generating visuals',
              timestamp: new Date().toISOString(),
            });
            const imageResponse = await this.generateImage(question.image);
            question.imagePath = imageResponse;
          } catch (imageError) {
            console.log(`Image Generation Error for question: ${question.question}. Error: ${imageError}`);
            throw new Error('Failed to generate image for visual question');
          }
        }
      }
  
      console.log('Exam generation successful');
      return parsedContent;
    } 
    catch (error) 
    {
      console.error('Error generating exam:', error);
      sendUpdate({ status: 'Error occurred during exam generation', timestamp: new Date().toISOString() });
      throw new Error('Failed to generate exam');
    }
  }
  
public async generateYGSexams(
  apiKey: string,
  formData: any,
  sendUpdate: (update: { status: string; progress?: string; timestamp: string }) => void
): Promise<any> {
  console.log("generate YGS exam is called");

  try {
    sendUpdate({
      status: "Preparing request",
      timestamp: new Date().toISOString(),
    });

    const sections = {
       Turkish: `Craft **10 questions**high-level Turkish comprehension and grammar questions aimed at native speakers with advanced literacy skills. Ensure the questions:
                 Focus on complex grammatical structures and nuanced uses of the Turkish language, including hypotheticals, subjunctives, and conditional clauses.
                 Include text excerpts from challenging classical or modern Turkish literature, essays, or poetry, emphasizing abstract themes and hidden stylistic nuances.
                 Require deep literary analysis, such as identifying layered text interpretations, advanced rhetorical techniques, and subtle shifts in tone or perspective.
                 Avoid visuals entirely; questions should be based solely on text comprehension and grammatical analysis.
                 Examples:
                 Analyze complex sentence structures for grammatical function or stylistic effect.
                 Deduce the author’s implicit meaning in a subtle or obscure metaphor.
                 Compare abstract ideas across different excerpts. Deliverables:
                 Provide all  challenging questions with 4 unique, plausible answer options. The correct answer should demand advanced reasoning and detailed understanding of Turkish grammar and literary analysis.
                 `,
    
        SocialSciences: `
                Craft advanced analytical questions (2 visual and 8 non-visual) for a well-educated Turkish audience, emphasizing deep understanding of Turkey’s historical, sociological, and geographic context.
                Visual Questions (2):
                Include realistic visuals or scenarios (e.g., timelines, geographic charts) with labeled legends.
                Provide 4 answer options, requiring synthesis of historical, cultural, and geographic knowledge.
                Focus on complex topics like:
                The Silk Road’s impact on Anatolia’s geopolitical and trade strategies.
                Effects of the 1923 Greece-Turkey population exchange on urban and economic dynamics.
                Geographic barriers’ roles (e.g., Taurus Mountains) in Ottoman military strategies.
                Non-Visual Questions (35):
                Create critical analysis scenarios without visuals.
                Explore nuanced topics, such as:
                Ottoman-era trade policies and regional alliances.
                World War I’s impact on Turkey’s borders and sociopolitical changes.
                Migration patterns post-1950 and their cultural consequences.
                Complexity:
                Ensure multifaceted questions connecting history, geography, and sociology.
                Avoid surface-level content; focus on underlying causes, effects, and interdependencies.
                Use lesser-known details to challenge advanced learners.
                Objective:
                Develop a rigorous set of questions to test critical thinking, synthesis, and deep knowledge of Turkey’s historical and global significance.
                `,
                                  
        Mathematics: `Create **advanced mathematical problems** that challenge conceptual understanding and require **multi-step reasoning**. Ensure that:
              - Include exactly **2 questions with visuals**:
                        - **exactly 1 geometric graphs** Visuals will depict triangles, circles, or their combinations.
                        Calculations will include solving for unknown angles, determining areas, or finding volumes where applicable.
                        - **exactly 1 trigonometric graphs** requiring interpretation, derivations, or solving equations.
                        - The remaining **8 questions** should not include visuals but must remain conceptually advanced and require multiple steps to solve.
                    **Complexity Requirements**:
                - All questions must be very highly complex and require multiple steps to solve.
                - Combine advanced concepts like **geometry**, **trigonometry**, **logic**, and **physics** for interdisciplinary challenges.
              `,
                  
        Science: `Develop in-depth science questions **in total 10 questions**emphasizing critical thinking and deduction. Ensure the questions:
                    Incorporate 2 unique, detailed visuals, such as:
                    Advanced circuit diagrams with labeled components for calculation-based problems.
                    Biochemical pathways requiring interpretation of processes.
                    Experimental setups prompting hypothesis formulation or error deduction.
                    Require problem-solving skills, such as predicting outcomes from incomplete data, analyzing anomalies in biological systems, or deducing conclusions from complex processes. Examples:
                    Present a circuit diagram and ask for detailed calculations of current, resistance, or power.
                    Provide an experimental setup and require predictions or error analysis based on partial observations. Deliverables:
                    Create 2 science questions, each with a detailed visual and 4 carefully crafted answer options. The correct answers should demand critical thinking and a deep understanding of scientific principles.`
                    };

    const allQuestions: any[] = [];

    for (const [section, instructions] of Object.entries(sections)) {
      sendUpdate({
        status: `Generating questions for ${section} section`,
        timestamp: new Date().toISOString(),
      });

      const requestBody = {
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are an AI assistant that generates exam questions in valid JSON format. Follow these rules:

             1. JSON must be an object or array.
             2. Use double quotes for all keys and strings.
             3. Escape special characters (\ -> \\, " -> \", newlines -> \\n).
             4. Avoid trailing commas in arrays.
             5. Numbers: No leading zeros; do not quote.
             6. Boolean and null values: Do not quote.
             7. Ensure JSON is well-formed with no truncation.
             8. Python code for visuals: Return as a single-line, syntactically correct string with no external references.

              Return only the validated JSON.`,
          },
          {
            role: "user",
            content: `Create **10 exam questions** for the **${section}** section. Ensure that all questions is with this  ${instructions}:
            1. Are written entirely in **Turkish**.
            2. Follow YGS standards and advanced difficulty. [https://dokuman.osym.gov.tr/pdfdokuman/2017/OSYS/YGS/YGSkitapcigi12032017.pdf].
            3. Focus on complex grammatical structures, nuanced meanings, and abstract literary analysis. Use excerpts from classical or modern Turkish literature to challenge comprehension.
            4. Include 4 unique answer options, with one correct and challenging answer.
            5. Format output in strict JSON, as:
                       {
                   "questions": [
                         {
                     "section": "${section}",
                     "question": "string (the exam question text, in Turkish)",
                     "options": ["option1", "option2", "option3", "option4"],
                      "answer": "string (the correct answer text)",
                      "image": "string (Python code for generating the image; optional for non-visual questions)"
                           }
                             ]
                            }
                          `,
                    },
            ],
                max_tokens: 8000,
                temperature: 0.1,
                top_p: 1,
                frequency_penalty: 0,
                presence_penalty: 0,
              };

      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      const result = await response.json();
      if (!response.ok) {
        console.error(`API Error Response:`, result);
        throw new Error(
          `API Error in ${section} section: ${result.error?.message || "Unknown error"}`
        );
      }

      const examContent = result.choices?.[0]?.message?.content;
      if (!examContent) {
        throw new Error(
          `Invalid response structure for ${section} section: missing content in choices`
        );
      }

      console.log(`Raw API Response for ${section} section:`, examContent);

      const sanitizedContent = examContent.replace(/```json|```/g, "").trim();
      let parsedContent = JSON.parse(sanitizedContent);

      

     
      try {
        parsedContent = JSON.parse(sanitizedContent);
      } catch (parseError) {
        console.error(`Error parsing JSON for ${section} section:`, parseError);
        console.error("Sanitized Content:", sanitizedContent);
        throw new Error(
          `Invalid JSON format in response for ${section} section. Check the raw response.`
        );
      }

      // Generate images for questions requiring them
      for (const question of parsedContent.questions) {
        if (question.image) {
          sendUpdate({
            status: `Generating image for ${section} question: ${question.question}`,
            progress: "Generating visuals",
            timestamp: new Date().toISOString(),
          });
          try {
            const imageResponse = await this.generateImage(question.image);
            question.imagePath = imageResponse;
          } catch (imageError) {
            console.error(
              `Error generating image for question in ${section} section:`,
              imageError
            );
            question.imagePath = null; // Fallback to null if image generation fails
          }
        }
      }

      // Append section name to each question
      parsedContent.questions.forEach((question: any) => {
        allQuestions.push({ section, ...question });
      });

    }

    const generatedExam = {
      titleId: formData.titleId,
      questions: allQuestions,
    };

    return generatedExam;
  } catch (error) {
    sendUpdate({
      status: "Error occurred during exam generation",
      timestamp: new Date().toISOString(),
    });
    console.error("Error in generateYGSexams:", error);
    throw error;
  }
}


  public async generateImage(pythonCode: string): Promise<string> 
  {
    const pythonServerUrl = 'http://python-api:9102/generate-plot';

    // Sanitize the Python code by reversing excessive escaping and formatting newlines correctly
    const formattedCode = pythonCode
        .replace(/\\\\n/g, '\n')  // Replace double-escaped newlines with actual newlines
        .replace(/\\\\/g, '\\');  // Replace double-escaped backslashes with single backslashes

    try {
        const response = await fetch(pythonServerUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                code: formattedCode,
                filename: `exam_image_${uuidv4()}.png`  // Unique filename for each image
            }),
        });

        if (!response.ok) {
            const errorResult = await response.json();
            throw new Error(`Error generating image: ${errorResult.error || 'Unknown error'}`);
        }

        const result = await response.json();
        return result.image_path;

    } catch (error) {
        console.error('Error calling Python server for image generation:', error);
        throw new Error('Failed to generate image');
    }
  }


  
  public async saveGeneratedExam(examData: CreateExamInterface, generatedExam: any): Promise<ExamModel> {
    try {
      console.log('Saving Exam Data:', { titleid: examData.titleid });
  
      if (!examData.titleid) {
        throw new Error('titleid is missing');
      }
  
      if (!generatedExam) {
        throw new Error('generatedExam content is missing');
      }
  
      const uniqueId = uuidv4();
      // Set the file path to the new directory
      const filePath = path.join( '/data', `exam_${examData.titleid}_${uniqueId}.json`);

  
      fs.writeFileSync(filePath, JSON.stringify(generatedExam, null, 2), 'utf8');
      console.log(`Generated exam saved to file: ${filePath}`);
  
      const examRecord = await ExamModel.create({
        titleid: examData.titleid,
        examdata: `exam_${examData.titleid}_${uniqueId}.json`,
      });
  
      return examRecord;
    } catch (error) {
      console.error('Error saving generated exam:', error);
      throw new HTTPException(500, 'Failed to save generated exam');
    }
  }
  
  // Get exams by title ID
  public async getExamsByTitleId(titleid: number): Promise<ExamModel[]> {
    try {
      const exams = await ExamModel.findAll({ where: { titleid } });
      if (!exams || exams.length === 0) {
        throw new HTTPException(404, 'No exams found for the provided title id');
      }
      return exams;
    } catch (error) {
      throw new HTTPException(500, 'Error retrieving exams');
    }
  }

  public async getExamsByTitleIdAndIds(titleid: number, examIds: number[]): Promise<ExamModel[]> 
  {
    console.log("Title ID:", titleid);
    console.log("Exam IDs:", examIds);

    try {
      const exams = await ExamModel.findAll({
        where: {
          titleid,
          examid: {
            [Op.in]: examIds, 
          },
        },
        logging: console.log,
      });
      if (!exams || exams.length === 0) {
        throw new HTTPException(404, 'No exams found for the provided title ID and exam IDs');
      }
      return exams;
    } catch (error) {
      throw new HTTPException(500, 'Error retrieving exams by title ID and exam IDs');
    }
  }
  

  // Method to evaluate a student's exam with retry logic
  public async evaluateExam(apiKey: string, examId: number, userId: number, studentAnswers: any): Promise<any> {
    const maxRetries = 1;
    let attempt = 0;
    let successful = false;

    while (attempt < maxRetries && !successful) {
      try {
        attempt++;
        console.log(`Attempt ${attempt} to evaluate the exam.`);

        // Fetch the exam content from the database using the examId
        const exam = await ExamModel.findByPk(examId);
        if (!exam) {
          throw new Error(`Exam with ID ${examId} not found`);
        }

        const examDataPath = path.join(`/data/${exam.examdata}`);
        if (!fs.existsSync(examDataPath)) {
          throw new Error(`Exam data file at ${examDataPath} not found`);
        }

        // Load the exam content from the JSON file
        const data = JSON.parse(fs.readFileSync(examDataPath, 'utf8'));
        if (!data) {
          throw new Error(`Failed to load exam data from ${examDataPath}`);
        }

        if (!studentAnswers || typeof studentAnswers !== 'object') {
          throw new Error('Invalid or missing student answers data');
        }

        // Save the student answers to a text file for future review
        const answersFilePath = path.join(__dirname, `../../studentAnswers/user_${userId}_exam_${examId}.txt`);
        fs.writeFileSync(answersFilePath, JSON.stringify(studentAnswers, null, 2), 'utf8');
        console.log(`Student answers saved to ${answersFilePath}`);
        console.log("Exam data is ", data);

      // Prepare the GPT API request body
      const requestBody = {
        model: 'gpt-4-turbo',
        messages: [
          {
            role: 'system',
            content: `You are an AI capable of evaluating exams based on provided correct answers and student responses. Your task is to calculate the total score and analyze performance based on different sections or topics of the exam. Provide the analysis in JSON format.
             The JSON must include:
              - "totalScore": "correctpoints/total number of questions"
              - "sectionAnalysis": { "sectionName": "score/total", ... }
              - "feedback": { "strengths": ["list of strong sections"], "weaknesses": ["list of weak sections"] }
             Follow JSON best practices as described earlier. Ensure the response adheres to these JSON rules:
              1. The JSON must represent an object or array.
              2. All keys must be strings enclosed in double quotes ("key").
              3. All strings must be enclosed in double quotes. Escape special characters using a backslash:
                - Use \\ for backslash, \" for double quotes, \\n for newlines, etc.
              4. Arrays should contain valid JSON values (e.g., strings, numbers, objects, arrays, true, false, null) and must not have trailing commas.
              5. No trailing commas are allowed in objects or arrays.
              6. Numbers must not have leading zeros unless the value is exactly zero, and must not be enclosed in quotes.
              7. Boolean values and null must not be quoted (e.g., "true" is invalid, true is valid).
              8. Avoid invalid characters or unescaped sequences. Use UTF-8 encoding.
              9. Properly close all braces and brackets. JSON must be well-formed and free of truncation issues.
              10. Avoid using imports in Python code that refer to a photo or external file in the response.
              11. Python code provided for visuals must be a single-line string and syntactically correct.
    
              Validate the JSON response before sending it to ensure it adheres to these rules. Do not include extraneous characters like code fences (\`\`\`) or formatting issues. If the response exceeds the token limit, prioritize completing the JSON structure over verbosity.`,
          },
          {
            role: 'user',
            content: `Evaluate the following exam carefully based on the data of the exam and student responses(if student responses are in another language like Turkish, you must still evaluate them).\n\n Exam Data:\n${JSON.stringify(data)}\n\nStudent Responses:\n${JSON.stringify(studentAnswers)} Consider one point(score) for each question.`,
          },
        ],
        max_tokens: 500,
        temperature: 0.3,
      };

      // Send the request to GPT API
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorResult = await response.json();
        throw new Error(`GPT API Error: ${errorResult.error?.message || 'Unknown error'}`);
      }

      const result = await response.json();
      console.log('GPT Response Content:', result.choices[0]?.message?.content);

      // Parse and validate the response as JSON
      let evaluation;
      try {
        evaluation = JSON.parse(result.choices[0]?.message?.content);
        if (typeof evaluation !== 'object' || !(evaluation.totalScore) || !(evaluation.sectionAnalysis) || !(evaluation.feedback)) {
          throw new Error('Invalid response format: Missing required fields');
        }
      } catch (parseError) {
        throw new Error('Failed to parse GPT response as JSON or required fields are missing');
      }

      const score = evaluation.totalScore;
      const sectionAnalysis = evaluation.sectionAnalysis;
      const feedback = evaluation.feedback;

      const scoreData = {
        totalScore: score,
        sectionAnalysis,
        feedback,
      };
      
      // Save the score in the grades table
      await GradeModel.create({
        userid: userId,
        examid: examId,
        score : scoreData,
      });

      console.log(`Score of ${score} successfully saved for user ${userId} on exam ${examId}`);
      console.log('Section Analysis:', sectionAnalysis);
      console.log('Feedback:', feedback);

      // Display insights to the user
      console.log(`Performance Insights for User ${userId} on Exam ${examId}:`);
      console.log('Strengths:', feedback.strengths);
      console.log('Weaknesses:', feedback.weaknesses);

      successful = true; // Mark the attempt as successful

      return { totalScore: score, sectionAnalysis, feedback };

    } catch (error) {
      console.error(`Error evaluating the exam on attempt ${attempt}:`, error);
      if (attempt >= maxRetries) {
        throw new Error('Evaluation failed after multiple attempts');
      }
    }
  }
  }

 // Method to evaluate a student's exam locally
public async evaluateYksExam(
  examId: number,
  userId: number,
  studentAnswers: any
): Promise<any> {
  console.log("evaluate yks is called");

  const maxRetries = 1;
  let attempt = 0;
  let successful = false;

  while (attempt < maxRetries && !successful) {
    try {
      attempt++;

      // Fetch the exam content from the database using the examId
      const exam = await ExamModel.findByPk(examId);
      if (!exam) {
        throw new Error(`Exam with ID ${examId} not found`);
      }

      const examDataPath = path.join(`/data/${exam.examdata}`);
      if (!fs.existsSync(examDataPath)) {
        throw new Error(`Exam data file at ${examDataPath} not found`);
      }

      // Load the exam content from the JSON file
      const data = JSON.parse(fs.readFileSync(examDataPath, "utf8"));
      if (!data) {
        throw new Error(`Failed to load exam data from ${examDataPath}`);
      }

      if (!studentAnswers || typeof studentAnswers !== "object") {
        throw new Error("Invalid or missing student answers data");
      }

      // Save the student answers to a text file for future review
      const answersFilePath = path.join(
        __dirname,
        `../../studentAnswers/user_${userId}_exam_${examId}.txt`
      );

      fs.writeFileSync(
        answersFilePath,
        JSON.stringify(studentAnswers, null, 2),
        "utf8"
      );
      console.log(`Student answers saved to ${answersFilePath}`);

      // Local evaluation logic
      const sectionResults: any = {};
      let correctAnswers = 0; // Track the number of correct answers
      const totalQuestions = data.questions.length; // Total number of questions

      data.questions.forEach((question: any, index: number) => {
        const studentAnswer = studentAnswers[index.toString()];
        const isCorrect = studentAnswer === question.answer;

        // Initialize section analysis
        if (!sectionResults[question.section]) {
          sectionResults[question.section] = { correct: 0, total: 0 };
        }

        // Update section analysis
        sectionResults[question.section].total += 1;
        if (isCorrect) {
          sectionResults[question.section].correct += 1;
          correctAnswers += 1; // Increment correct answers
        }
      });

      // Convert sectionResults to the desired format: "section": "correct/total"
      const formattedSectionResults: Record<string, string> = {};
      Object.entries(sectionResults).forEach(([section, result]: any) => {
        formattedSectionResults[section] = `${result.correct}/${result.total}`;
      });

      // Generate feedback
      const strengths: string[] = [];
      const weaknesses: string[] = [];
      Object.entries(sectionResults).forEach(([section, result]: any) => {
        const accuracy = (result.correct / result.total) * 100;
        if (accuracy >= 75) strengths.push(section);
        else weaknesses.push(section);
      });

      const feedback = { strengths, weaknesses };

      // Calculate totalScore as a string in "correct/total" format
      const totalScore = `${correctAnswers}/${totalQuestions}`;

      const evaluation = {
        totalScore,
        sectionAnalysis: formattedSectionResults, // Use formatted results
        feedback,
      };

      // Save the evaluation result to the database
      await GradeModel.create({
        userid: userId,
        examid: examId,
        score: evaluation,
      });

      console.log(
        `Score of ${totalScore} successfully saved for user ${userId} on exam ${examId}`
      );
      console.log("Section Analysis:", formattedSectionResults);
      console.log("Feedback:", feedback);

      successful = true; // Mark the attempt as successful
      return evaluation;
    } catch (error) {
      console.error(`Error evaluating the exam on attempt ${attempt}:`, error);
      if (attempt >= maxRetries) {
        throw new Error("Evaluation failed after multiple attempts");
      }
    }
  }
}

  
  public async editExamById(examId: string, newContent: any): Promise<ExamModel> {
    try {
      console.log("ExamService: Updating exam by ID");
  
      // Fetch the exam record from the database
      const examRecord = await ExamModel.findOne({ where: { examid: examId } });
  
      if (!examRecord) {
        throw new Error("Exam not found");
      }
  
      // Construct the file path using the `examdata` field
      const filePath = path.join( '/data', examRecord.examdata);
  
      // Overwrite the file with the new content
      fs.writeFileSync(filePath, JSON.stringify(newContent, null, 2), 'utf8');
      console.log(`Exam updated successfully in file: ${filePath}`);
  
      await examRecord.save();
  
      return examRecord;
    } catch (error) {
      console.error("Error updating exam:", error);
      throw new HTTPException(500, "Failed to update exam");
    }
  }
  
 

}
