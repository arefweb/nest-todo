import { Injectable, Res } from '@nestjs/common';
import type { Response } from 'express';

type HelloRes = {
  greeting: string,
}

@Injectable()
export class AppService {
  getHello(@Res() response: Response): Response<HelloRes> {
    return response.status(200).json({ greeting: 'Hello World' });
  }
}
