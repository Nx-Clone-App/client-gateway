import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { AuthController } from './auth.controller';
import { envs } from 'src/config/envs';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_SERVICE',
        transport: Transport.TCP,
        options: {
          host: envs.authMsHost,
          port: envs.authMsPort,
        }
      }
    ])
  ],
  controllers: [AuthController],
})
export class AuthModule {}
