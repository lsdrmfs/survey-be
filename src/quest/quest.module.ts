import { Module } from '@nestjs/common'
import { QuestController } from './quest.controller'
import { QuestService } from './quest.service'

import { TypeOrmModule } from '@nestjs/typeorm'
import { Quest } from './quest.entity'
@Module({
  imports: [TypeOrmModule.forFeature([Quest])],
  controllers: [QuestController],
  providers: [QuestService],
  exports: [QuestService]//For Stat
})
export class QuestModule { }
