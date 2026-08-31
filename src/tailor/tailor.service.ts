import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class TailorService {
  private readonly openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  // TODO: implement
  //
  // Take the resume and the job description, call the model, and return
  // the tailored resume as structured data.
  //
  // See README.md for the requirements.
  async tailorResume(resumeText: string, jobDescription: string): Promise<unknown> {
    throw new Error('Not implemented');
  }
}
