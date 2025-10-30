import {IsString,IsNotEmpty, IsEmail} from "class-validator";
export class CreateCustomersDTO{
    @IsEmail()
    @IsNotEmpty()
    email: string

    @IsNotEmpty()
    @IsString()
    nome: string
}