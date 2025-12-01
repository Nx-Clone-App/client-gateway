import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject('AUTH_SERVICE') private authClient: ClientProxy,
  ) { }

  @Post()
  async create(@Body() loginDto: LoginDto) {
    try {
      const loginResult = await firstValueFrom(
        this.authClient.send('login', loginDto)
      );

      return loginResult;
    } catch (error) {
      throw new RpcException(error);
    }
  }
}
