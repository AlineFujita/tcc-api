import {
    IsEmail,
    IsNotEmpty,
    IsString,
    MaxLength,
    MinLength,
} from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @IsEmail()
    @MaxLength(150)
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    @MaxLength(100)
    password: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    phone: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    address: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    city: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    state: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    zip: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    cpf: string;
}
