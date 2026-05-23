import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHellooo(): string {
    return 'Hello World!';
  }
}
