import { Body, Controller, Post } from '@nestjs/common';
import { TailorService } from './tailor.service';
import { TailorRequestDto } from './dto/tailor-request.dto';

@Controller('tailor')
export class TailorController {
  constructor(private readonly tailorService: TailorService) {}

  // TODO: implement
  @Post()
  async tailor(@Body() body: TailorRequestDto) {
    return this.tailorService.tailorResume(body.resumeText, body.jobDescription);
  }
}
