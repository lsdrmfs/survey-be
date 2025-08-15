import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

@Entity()
export class Answer {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    be_id: number // 对应问卷id

    @Column('simple-json') // 使用 simple-json 类型存储数组/对象
    answerList: {
        fe_id: string
        value: string[]
    }[]

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}