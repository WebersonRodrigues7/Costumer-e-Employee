import { Body, Controller, Get, Post, Put, Delete, Param} from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CreateCustomersDTO } from './dto/upsert-customers.dto';


@Controller('customers')
export class CustomersController {
    constructor(private readonly costumersService: CustomersService) {}


    @Get()
    findAll(){
        return this.costumersService.findAll();
    }
    @Post()
    create(@Body() customersBody: CreateCustomersDTO) {
        return this.costumersService.create(customersBody)
    }

    @Put(':id')
    update(@Param('id') customerid: number, @Body() updatebody: CreateCustomersDTO) { 
        return this.costumersService.update(customerid, updatebody)
    }

    @Delete(':id')
    delete(@Param('id') customerid: number){
        return this.costumersService.delete(customerid)
    }
    




}