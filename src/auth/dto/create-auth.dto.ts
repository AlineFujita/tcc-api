import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { CreateUserDto } from '../../users/dto/create-user.dto';

export class CreateAuthDto extends CreateUserDto {}

export class RegisterAuthDto extends CreateUserDto {}

export class LoginAuthDto {
  @IsEmail()
  @MaxLength(150)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(100)
  password: string;
}
