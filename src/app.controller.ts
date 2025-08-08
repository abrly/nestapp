/* eslint-disable prettier/prettier */
import { Controller, Get, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { join } from 'path';
import { Response } from 'express'; // ✅ Correct type

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(@Res() res: Response): void {   
     res.sendFile(join(__dirname, '..', '..', 'public', 'index.html'));
  }
}
