import { Module } from '@nestjs/common'
import { UserService } from './user.service'
import { UserController } from './user.controller'

import { TypeOrmModule } from '@nestjs/typeorm'
import { User } from './user.entity'
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UserService],
  controllers: [UserController],
  exports: [UserService]//给Auth使用findOne登录验证
})
export class UserModule { }
