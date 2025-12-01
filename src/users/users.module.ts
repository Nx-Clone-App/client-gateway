import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { UsersController } from './users.controller';
import { envs } from 'src/config/envs';
import { AccountController } from 'src/account/account.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USERS_SERVICE', 
        transport: Transport.TCP,
        options: {
          host: envs.usersMsHost,
          port: envs.usersMsPort
        }
      },
    ]),
    JwtModule.register({
      global: true,
      secret: envs.jwtSecret,
      signOptions: {expiresIn: '5m'}
    }),
  ],
  controllers: [UsersController],
})
export class UsersModule {}
