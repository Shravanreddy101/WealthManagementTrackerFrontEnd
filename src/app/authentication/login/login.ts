import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {

  username = '';
  password = '';
  showPassword = false;
  errorMessage = '';

  constructor(private userService:UserService, private router:Router){}

  

  login():void{
    this.userService.userLogin(this.username, this.password).subscribe({
      next:(res) =>{
        console.log('Login Successful', res);
        console.log(this.username, this.password);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Login Failed', err);
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}
