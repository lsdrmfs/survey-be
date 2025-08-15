import { Controller, Get, Request, Body, Post } from '@nestjs/common'
import { AuthService } from './auth.service'
import { UserDto } from '../user/user.dto'
import { Public } from './decorators/public.decorator'

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @Post('login')
    async login(@Body() user: UserDto) {
        const { username, password } = user
        return this.authService.signIn(username, password)
    }

    @Get()
    async getProfile(@Request() req: any) {
        return req.user
    }
}
