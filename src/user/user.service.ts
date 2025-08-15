import { Injectable } from '@nestjs/common'
import { UserDto } from './user.dto'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User } from './user.entity'

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(User) private readonly userRepository: Repository<User>
    ) { }

    //注册
    async create(userData: UserDto): Promise<User> {
        const user = this.userRepository.create(userData)
        return this.userRepository.save(user)
    }
    //登录
    async findOne(username: string, password: string): Promise<User | null> {
        return this.userRepository.findOne({
            where: {
                username,
                password
            }
        })
    }
}
