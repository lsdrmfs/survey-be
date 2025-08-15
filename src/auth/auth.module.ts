import { Module } from '@nestjs/common'
import { UserModule } from 'src/user/user.module'
import { JwtModule } from '@nestjs/jwt'
import { jwtConstants } from './constants'
import { APP_GUARD } from '@nestjs/core'
import { AuthGuard } from './auth.guard'
@Module({
    imports: [
        UserModule,
        JwtModule.register({
            global: true,
            secret: jwtConstants.secret,
            signOptions: { expiresIn: '1d' }
        }),],
    providers: [
        {//全局AuthGuard
            provide: APP_GUARD,
            useClass: AuthGuard,
        },
    ],
    // controllers: [AbortController]
})
export class AuthModule {

}
