import { Controller, Get, Query, Param, Patch, Body, HttpException, HttpStatus, Post, Delete, Redirect } from '@nestjs/common'
import { UserService } from './user.service'
import { Public } from 'src/auth/decorators/public.decorator'
import { UserDto } from './user.dto'

@Controller('user')
export class UserController {

    constructor(private readonly userService: UserService) { }

    @Public()
    @Post('register')
    async register(@Body() userDto: UserDto) {
        try {
            return await this.userService.create(userDto)
        } catch (error) {
            throw new HttpException(error, HttpStatus.BAD_REQUEST)
        }
    }

    @Public()
    @Post('login')
    @Redirect('/api/auth/login', 307)//重定向 307临时 308永久
    async login() {
        return
    }

    @Get()
    @Redirect('/api/auth', 302)//重定向 302临时 301永久
    async user() {
        return
    }
}
