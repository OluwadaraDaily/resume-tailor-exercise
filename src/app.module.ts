import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TailorModule } from './tailor/tailor.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), TailorModule],
})
export class AppModule {}
