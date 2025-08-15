import { HttpStatus, Injectable, HttpException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Answer } from './answer.entity'
@Injectable()
export class AnswerService {

    constructor(@InjectRepository(Answer) private readonly answerRepository: Repository<Answer>) { }
    //CS
    async create(body) {
        const answer = this.answerRepository.create(body)
        return await this.answerRepository.save(answer)
    }

    //FE
    async findAll(be_id: number, page: number, pageSize: number) {
        return await this.answerRepository.find({
            where: { be_id },
            order: { id: 'DESC' },
            skip: (page - 1) * pageSize,
            take: pageSize
        })
    }

    async count(be_id: number) {
        return await this.answerRepository.count({ where: { be_id } })
    }

}
