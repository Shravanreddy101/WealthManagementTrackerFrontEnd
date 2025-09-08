import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

export interface createBudget {
    month:number;
    year:number;
    amount:number | null;
    categoryId:number;
}


export interface Budget {
    id:number;
    month:number;
    year:number;
    amount:number;
    categoryId:number;
    categoryName:String;
}



@Injectable({
    providedIn:'root'
})

export class BudgetService{
    private baseUrl = 'http://localhost:8080/budgets';

    constructor(private http:HttpClient){}


    createBudget(budget:createBudget): Observable<any> {
        return this.http.post(this.baseUrl + "/create", budget, {withCredentials:true});
    }


    getBudgets():Observable<Budget[]> {
        return this.http.get<Budget[]>(this.baseUrl + "/getBudgets", {withCredentials:true});
    }
    
}