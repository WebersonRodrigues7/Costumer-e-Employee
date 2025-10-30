import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDTO } from 'src/dto/create-employee.dto';

@Controller('employee')
export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService) {}
    @Get(':id')
    findOne(@Param('id') employeeid: number){
        return this.employeeService.findOne(employeeid)
    }
    @Get()
    findAll(){
     return this.employeeService.findAll()
    }

    @Post()
    create(@Body() employeeBody: CreateEmployeeDTO){
        return this.employeeService.create(employeeBody)
    }

    @Put(':id')
    update(@Param('id') employeeid: number , @Body() employeeBody: CreateEmployeeDTO){
        return this.employeeService.update(employeeid ,employeeBody)

    }

    @Delete(':id')
    delete(@Param('id') employeeid:number){
        return this.employeeService.delete(employeeid)
    }
}




