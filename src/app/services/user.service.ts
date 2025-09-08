import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

    export interface User {
        username: string;
        password: string;
        email: string;
    }



@Injectable({
    providedIn: 'root'
})
export class UserService {
    private baseUrl = 'http://localhost:8080/users';

    constructor(private http:HttpClient){}

    userSignUp(user:User):Observable<any>{
        return this.http.post(this.baseUrl + '/create', user, { withCredentials: true });
    }


    userLogin(username:string, password:string):Observable<any>{
        const body = {username, password};
        return this.http.post(this.baseUrl + '/login', body, { withCredentials: true });
    }

    logout():Observable<any>{
        return this.http.post(this.baseUrl + '/logout',{},{withCredentials:true});
    }


    getUserById(id:number):Observable<any>{
        return this.http.get(this.baseUrl + `/findUser/${id}`, {withCredentials:true});
    }

    
}