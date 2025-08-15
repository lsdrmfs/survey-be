import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common'
import { StatService } from './stat.service'
import { Public } from 'src/auth/decorators/public.decorator'
@Controller('stat')
export class StatController {
    constructor(private readonly statService: StatService) { }

    @Public()
    @Get(':be_id')
    async getAnswers(
        @Param('be_id', ParseIntPipe) be_id: number,
        @Query('page', ParseIntPipe) page: number,
        @Query('pageSize', ParseIntPipe) pageSize: number
    ) {
        return await this.statService.getAll(be_id, page, pageSize)
    }

    @Get(':be_id/:fe_id')
    async getCharts(
        @Param('be_id') be_id: number,
        @Param('fe_id') fe_id: string,
    ) {
        return await this.statService.getCpnsStat(be_id, fe_id)
    }
}
