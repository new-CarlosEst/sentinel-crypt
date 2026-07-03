import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Sentinel Crypt Backend - Corriendo el puerto 3000';
  }
}
