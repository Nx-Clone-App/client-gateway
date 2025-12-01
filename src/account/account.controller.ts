import { Controller, Post, Body, Inject } from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('account')
export class AccountController {
  constructor(
    @Inject('ACCOUNTS_SERVICE') private accountClient: ClientProxy,
  ) {}

  @Post()
  async create(@Body() createAccountDto: CreateAccountDto) {
    try {
      const result = await firstValueFrom(
         this.accountClient.send('createAccount', createAccountDto)
      );

      return result
    } catch (error) {
      throw new RpcException(error)
    }
  }
}