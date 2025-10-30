import {IsString, IsNotEmpty, IsEmail}  from "class-validator";
export class CreateEmployeeDTO{
    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    @IsString()
    nome: string
}