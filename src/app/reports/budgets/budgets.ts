import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Budget, BudgetService, createBudget } from '../../services/budgets.service';
import { Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-budgets',
  standalone:true,
  imports: [CommonModule, FormsModule],
  templateUrl: './budgets.html',
  styleUrl: './budgets.scss'
})
export class Budgets implements OnInit {

  constructor(private budgetService:BudgetService, private router:Router, private categoryService:CategoryService, private snackBar:MatSnackBar){}


  newBudget:createBudget = {
    month: 0,
    year: 0,
    amount: null,
    categoryId: 0
  }

  budget!:Budget;

  categories: any = [];

  years: number[] = [2025,2026];


  months = [
    { value: 0, name: 'January' },
    { value: 1, name: 'February' },
    { value: 2, name: 'March' },
    { value: 3, name: 'April' },
    { value: 4, name: 'May' },
    { value: 5, name: 'June' },
    { value: 6, name: 'July' },
    { value: 7, name: 'August' },
    { value: 8, name: 'September' },
    { value: 9, name: 'October' },
    { value: 10, name: 'November' },
    { value: 11, name: 'December' }
  ];

  ngOnInit(): void {
      this.getCategories();
  }



  getCategories(){
    this.categoryService.getCategories().subscribe({
      next: (res) => {
        this.categories = res;
        }
      });
    }

  createBudget(){
    this.newBudget.month += 1;
    this.budgetService.createBudget(this.newBudget).subscribe({
      next: (res) => {
        this.budget = res;
        this.snackBar.open("Budget Added!", "Close", {duration:5000});
        console.log(this.budget);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.snackBar.open("Error adding budget", "Close", {duration:5000});
        console.error(err);
      }
    });
  }
}
