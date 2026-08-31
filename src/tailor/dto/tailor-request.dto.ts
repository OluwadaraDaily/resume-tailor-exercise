import { IsString, MinLength } from 'class-validator';

export class TailorRequestDto {
  @IsString()
  @MinLength(50)
  resumeText: string;

  @IsString()
  @MinLength(20)
  jobDescription: string;
}
