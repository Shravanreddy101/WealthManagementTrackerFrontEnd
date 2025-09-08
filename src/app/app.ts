import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from './services/user.service';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('finance-tracker');


  constructor(private userService:UserService, private router:Router){}

  message = '';
  



  


  logout(){
    this.userService.logout().subscribe({
      next: (res) => {
        this.message = res;
        console.log("User logged out");
        this.router.navigate(['/login']);
      }
    })
  }


  


}
