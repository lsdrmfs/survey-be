import { Injectable } from '@nestjs/common'
import { nanoid } from 'nanoid'

import { InjectRepository } from '@nestjs/typeorm'
import { Repository, Like } from 'typeorm'
import { Quest } from './quest.entity'

@Injectable()
export class QuestService {
    constructor(@InjectRepository(Quest)
    private readonly questRepository: Repository<Quest>
    ) { }
    //Search
    async findAll(
        keyword: string,
        page: number,
        pageSize: number,
        isDeleted: boolean,
        isStar: boolean,
        author: string
    ) {
        return await this.questRepository.find({
            where: {
                ...(keyword && { title: Like(`%${keyword}%`) }),
                isDeleted,
                isStar,
                author
            },
            order: { id: 'DESC' },
            skip: (page - 1) * pageSize,
            take: pageSize
        })
    }
    async count(keyword: string, isDeleted: boolean, isStar: boolean, author: string) {
        return await this.questRepository.count({
            where: {
                ...(keyword && { title: Like(`%${keyword}%`) }),
                isDeleted,
                isStar,
                author
            }
        })
    }

    //C
    async createOne(author: string) {
        const newQuestion = this.questRepository.create({
            title: '',
            author,
            desc: '问卷描述',
            cpns: [
                {
                    fe_id: nanoid(),
                    type: 'questTitle',
                    title: '标题',
                    props: { text: '问卷标题', level: 1, isCenter: false }
                }
            ]
        })
        const saved = await this.questRepository.save(newQuestion)
        saved.title = '新建问卷' + saved.id
        return await this.questRepository.save(saved)
    }
    //R
    async findOne(id: number) {
        return await this.questRepository.findOne({
            where: { id }
        })
    }
    //U
    async patchOne(id: number, body: any, author: string) {
        return await this.questRepository.update({ id, author }, body)
    }
    //D
    async deleteOne(id: number, author: string) {
        return await this.questRepository.delete({ id, author })
    }

    //Delete
    async deleteMany(ids: [], author: string) {
        return await this.questRepository
            .createQueryBuilder()
            .delete()
            .where("id IN (:...ids)", { ids })
            .andWhere("author = :author", { author })
            .execute()
    }

    //COPY
    async duplicate(id: number, author: string) {
        const quest = await this.questRepository.findOne({ where: { id } })
        const newQuest = this.questRepository.create({
            ...quest,
            id: undefined,
            title: quest?.title + '副本',
            author,
            cpns: quest?.cpns.map(component => {
                return {
                    ...component,
                    fe_id: nanoid(),
                }
            })
        })
        return await this.questRepository.save(newQuest)
    }
}