import { IsString, MinLength, MaxLength, IsNotEmpty } from 'class-validator'

export class UserDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(6)
    @MaxLength(8)
    readonly username: string

    @IsNotEmpty()
    @IsString()
    @MinLength(6)
    @MaxLength(8)
    readonly password: string
}