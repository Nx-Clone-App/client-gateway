import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { AccountController } from './account.controller';
import { envs } from 'src/config/envs';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'ACCOUNTS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: envs.accountMsHost,
          port: envs.accountMsPort,
        }
      }
    ])
  ],
  controllers: [AccountController],
})
export class AccountModule {}
