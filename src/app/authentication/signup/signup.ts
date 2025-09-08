import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../services/user.service';


@Component({
  selector: 'app-signup',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {

    constructor(private userService:UserService, private router:Router){}

    username = '';
    password = '';
    email = '';
    showPassword = false;
    errorMessage = '';

    signUp():void{
      let user: User = {
      username : this.username,
      password : this.password,
      email : this.email,
      };
      this.userService.userSignUp(user).subscribe({
        next: (res) => {
          console.log("Sign-up Successfull", res);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error("Sign-up invalid", err);
          this.errorMessage = "Email already in use";
        }
      });
    }
}
