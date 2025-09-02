import { Service } from 'typedi';

interface GptRequestBody {
  model: string;
  messages: Array<{
    role: 'system' | 'user' | 'assistant';
    content: string;
  }>;
  max_tokens?: number;
  temperature?: number;
}

@Service()
export class GptService {
  private readonly maxRetries = 3; // Default max retries

  // Centralized method to send requests to GPT API
  public async sendRequestToGpt(apiKey: string, requestBody: GptRequestBody): Promise<any> {
    let retryCount = 0;

    while (retryCount < this.maxRetries) {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
        });

        const result = await response.json();

        // Log the full response to inspect its structure
        console.log('Full API Response:', result);

        // Check if the API call was successful
        if (!response.ok) {
          console.error('API Error:', result);
          throw new Error(`Error from GPT API: ${result.error?.message || 'Unknown error'}`);
        }

        // Return the result or its relevant part
        return result;

      } catch (error) {
        retryCount += 1;
        console.error('Error communicating with GPT API, attempt:', retryCount, error);

        if (retryCount >= this.maxRetries) {
          throw new Error('Failed to communicate with GPT API after multiple retries');
        }
      }
    }
  }
}
