import { IsString, MinLength, MaxLength, IsNotEmpty, IsNumber } from 'class-validator'

export class QuestDto {
    @IsNotEmpty()
    id: number
    // @IsNotEmpty()
    // @MinLength(3)
    // @MaxLength(6)
    // title: string
    // author: string
    // desc: string
    // js: string
    // css: string
    // isPublished: boolean
    // isStar: boolean
    // isDeleted: boolean
    // cpns: Array<{
    //     fe_id: string
    //     type: string
    //     title: string
    //     props: object
    // }>
    // createdAt: Date
    // updatedAt: Date
}