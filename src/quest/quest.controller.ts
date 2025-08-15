import { Controller, Get, Query, Param, Patch, Body, Request, HttpException, HttpStatus, Post, Delete, ParseBoolPipe } from '@nestjs/common'
import { QuestService } from './quest.service'
import { Public } from 'src/auth/decorators/public.decorator'
import { QuestDto } from './quest.dto'
@Controller('quest')
export class QuestController {
    constructor(private readonly questService: QuestService) { }
    //RS
    @Get()
    async findAll(
        @Query('keyword') keyword: string,
        @Query('page') page: number,
        @Query('pageSize') pageSize: number,
        @Query('isDeleted', ParseBoolPipe) isDeleted: boolean,
        @Query('isStar', ParseBoolPipe) isStar: boolean,
        @Request() request: any
    ) {
        const author = request.user.username
        const list = await this.questService.findAll(
            keyword,
            page,
            pageSize,
            isDeleted,
            isStar,
            author
        )
        const count = await this.questService.count(keyword, isDeleted, isStar, author)
        return { list, count }
    }

    //C
    @Post()
    createOne(@Request() req: any) {
        const author = req.user.username
        return this.questService.createOne(author)
    }

    //R
    @Public()
    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.questService.findOne(id)
    }

    //U
    @Patch(':id')
    patchBody(@Param('id') id: number, @Body() body: QuestDto, @Request() req) {
        const author = req.user.username

        return this.questService.patchOne(id, body, author)
    }

    //D
    @Delete(':id')
    deleteOne(@Param('id') id: number, @Request() req) {
        const author = req.user.username
        return this.questService.deleteOne(id, author)
    }

    //DS
    @Delete()
    deleteMany(@Body() { ids }, @Request() req) {
        const author = req.user.username
        return this.questService.deleteMany(ids, author)
    }
    //Copy
    @Post('duplicate/:id')
    duplicate(@Param('id') id: number, @Request() req) {
        const author = req.user.username
        return this.questService.duplicate(id, author)
    }
}
