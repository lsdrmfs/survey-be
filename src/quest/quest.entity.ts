import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

@Entity()
export class Quest {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ nullable: false })
    title: string

    @Column({ nullable: false })
    author: string

    @Column({ nullable: true })
    desc: string

    @Column({ nullable: true })
    js: string

    @Column({ nullable: true })
    css: string

    @Column({ default: false })
    isPublished: boolean

    @Column({ default: false })
    isStar: boolean

    @Column({ default: false })
    isDeleted: boolean

    @Column('simple-json', { nullable: true })
    cpns: Array<{
        fe_id: string
        type: string
        title: string
        props: object
    }>

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}