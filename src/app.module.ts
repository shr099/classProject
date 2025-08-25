import { Module } from '@nestjs/common';
// import { AppController } from './auth/controller/app.controller';
// import { AppService } from './auth/service/app.service';
// import { AuthRepository } from './auth/repository/auth.repository';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [AuthModule],
})
export class AppModule {}
