import { Module } from '@nestjs/common'
import { QuestModule } from './quest/quest.module'
import { ConfigModule } from '@nestjs/config'
import { UserModule } from './user/user.module'
import { AuthController } from './auth/auth.controller'
import { AuthService } from './auth/auth.service'
import { AuthModule } from './auth/auth.module'
import { AnswerModule } from './answer/answer.module'
import { StatModule } from './stat/stat.module'
import { TypeOrmModule } from '@nestjs/typeorm'
@Module({
  imports: [
    ConfigModule.forRoot(),
    QuestModule,
    UserModule,
    AuthModule,
    AnswerModule,
    StatModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: `${process.env.DB}`,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // 开发环境下自动同步实体到数据库结构
      logging: ['error']
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AppModule { }