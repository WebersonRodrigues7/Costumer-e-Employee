import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomersDTO } from './dto/upsert-customers.dto';
@Injectable()
export class CustomersService {
    private customers: Array<any>

    constructor(){
        this.customers = [{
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
        return this.customers;
    }
    create(customer: CreateCustomersDTO){
        
        const newCustomer = {
            customer
            
        };
        this.customers.push(newCustomer);

        return customer;
    }
    /* deleter(id: number){
        const index = this.customers.findIndex(c => c.id === id);
        if (index != id) { 
            return{sucess: false, message: `Cliente com id ${id} não encontrado`}
        }
        this.customers.splice(index, 1);
        return {message: `Cliente ${id} deletado`}
    
    }    
    */
    update(id: number, customer: CreateCustomersDTO){
        const index = this.customers.findIndex((custom) => custom.id == id)
        if (index == -1){
            throw new NotFoundException('Produto não encontrado')
        }

        this.customers[index] = {
            'id': this.customers[index].id,
            ...customer
        }

        return {
            message: "Costumer atualizado com sucesso"
        }
    }

    delete(id: number){
        this.customers = this.customers.filter((custom) => custom.id != id);
        return {
            message: "Customer removido com sucesso"
        }
    }
}
