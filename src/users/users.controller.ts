import { Controller, Get, Post, Body, Param, Delete, Inject, Patch, UseGuards } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { ClientProxy, RpcException } from '@nestjs/microservices';

import { CreateUserDto } from './dto/create-user.dto';
import { ReactivateUserDto } from './dto/reactivate-user.dto';
import { AuthGuard } from 'src/auth/guard/auth.guard';

@Controller('users')
export class UsersController {
  constructor(
    @Inject('USERS_SERVICE') private usersClient: ClientProxy,
  ) { }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    try {
      const createUser = await firstValueFrom(
        this.usersClient.send('createUser', createUserDto)
      );
      console.log(createUser);
      

      return createUser;
    } catch (error) {
      throw new RpcException(error);
    }

  }

  @Get()
  @UseGuards(AuthGuard)
  async findAll() {
    try {
      const users = await firstValueFrom(
        this.usersClient.send('findAllUsers', {})
      );

      return users;
    } catch (error) {
      throw new RpcException(error);
    }

  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async findOne(@Param('id') id: string) {
    try {
      const user = await firstValueFrom(
        this.usersClient.send('findOneUser', { id })
      );

      return user;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Patch()
  async reactivate(@Body() reactivateUserDto:ReactivateUserDto) {
    try {
      const reactivatedUser = await firstValueFrom(
        this.usersClient.send('reactivateUser', reactivateUserDto)
      );
      return reactivatedUser;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async remove(@Param('id') id: string) {
    try {
      const removedUser = await firstValueFrom(
        this.usersClient.send('deleteUser', { id })
      );

      return removedUser;
    } catch (error) {
      throw new RpcException(error);
    }
  }
}
