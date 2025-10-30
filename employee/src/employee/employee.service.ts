import { Injectable, NotFoundException } from '@nestjs/common';
import { NotFoundError } from 'rxjs';
import { CreateEmployeeDTO } from 'src/dto/create-employee.dto';

@Injectable()
export class EmployeeService {
    private employee: Array<any>;

    constructor(){
        this.employee = [{
            'id': 1,
            'email': 'webersongiovani@gmail.com',
            'nome':'weberson'
        },
        {
            'id': 2,
            'email': 'webersongiovani2@gmail.com',
            'nome':'weberson'
        }]
    }

    findAll(){
        return this.employee;
    }

    findOne(id: number){
        const index = this.employee.find((e => e.id == id))
        if(!index){
            throw new NotFoundException('Produto não encontrado')
        }

        return index

    }

    create(employee: CreateEmployeeDTO){
        const newEmployee = {
            ...employee
        }

        this.employee.push(newEmployee);
        
        return employee;
    }

    update(id: number, employee: CreateEmployeeDTO){
        const index = this.employee.findIndex((employe) => employe.id == id)
        if(index == -1){
            throw new NotFoundException('Produto não encontrado')
        }

        this.employee[index] = {
            "id": this.employee[index].id,
            ...employee
        }

        return {
            message: "Atualizado com sucesso"
        }
    }

    delete(id:number){
        this.employee = this.employee.filter((custom) => custom.id != id);
        return {
            message: "Employee removido com sucesso"
        }
    }

    
}
    
 