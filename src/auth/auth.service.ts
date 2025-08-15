import { Injectable, UnauthorizedException } from '@nestjs/common'
import { UserService } from 'src/user/user.service'
import { JwtService } from '@nestjs/jwt'
@Injectable()
export class AuthService {

    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService
    ) { }

    //登录验证
    async signIn(username: string, password: string) {
        const user = await this.userService.findOne(username, password)
        if (!user) {
            throw new UnauthorizedException('用户名或密码错误')
        }
        //处理明文密码
        const { password: del, ...userInfo } = user
        return {
            token: this.jwtService.sign(userInfo)
        }
    }
}
