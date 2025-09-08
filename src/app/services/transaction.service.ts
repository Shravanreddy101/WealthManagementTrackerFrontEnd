import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";


    export interface TransactionDTO {
        id:number;
        type: 'INCOME' | 'EXPENSE';
        amount: number;
        description? : string;
        date : string;
        categoryId? : number;
        newCategoryName? : string;
    }

    export interface createTransactionDTO {
        type: 'INCOME' | 'EXPENSE';
        amount: number;
        description? : string;
        date : string;
        categoryId? : number;
        newCategoryName? : string;
    }



@Injectable({
    providedIn: 'root'
})
export class TransactionService {
    private baseUrl = 'http://localhost:8080/transactions';

    constructor(private http:HttpClient){}
    

    createTransaction(transaction:createTransactionDTO): Observable<any>{
        return this.http.post(this.baseUrl + '/create', transaction, { withCredentials: true });
    }

    getTransactions():Observable<any>{
        return this.http.get(this.baseUrl + '/getTransactions', {withCredentials:true});
    }


    getTotals():Observable<any>{
        return this.http.get(this.baseUrl + '/totals', {withCredentials:true});
    }


    deleteTransaction(id:number):Observable<any>{
        return this.http.delete(this.baseUrl + `/delete/${id}`, {withCredentials: true});
    }



    updateTransaction(transaction:TransactionDTO):Observable<any>{
        return this.http.patch(this.baseUrl + `/update/${transaction.id}`, transaction, {withCredentials:true});
    }



    getTransactionById(id:number):Observable<any>{
        return this.http.get(this.baseUrl + `/findById/${id}`, {withCredentials:true});
    }

    

    
}