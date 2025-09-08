import { Component, OnInit } from '@angular/core';
import { TransactionDTO, TransactionService } from '../../services/transaction.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { Budget, BudgetService } from '../../services/budgets.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})



export class Dashboard implements OnInit {

  constructor(private budgetService:BudgetService ,private transactionService:TransactionService,private categoryService:CategoryService, private router:Router, private snackBar:MatSnackBar){}

  transactions: TransactionDTO[] = [];
  filteredTransaction:TransactionDTO[] = [];
  budgets: Budget[] = [];
  filteredBudgets: Budget[] = [];


  spent: number = 0;
  
  

  categories: any = [];

  totals: {category: string; total: number}[] = [];
  


  selectedMonth: number | null = null;
  monthName: string = '';
  
  income: number = 0;
  expenses: number = 0;
  netIncome: number = 0;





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


  ngOnInit(){
    this.getTransactions();
    this.getCategories();
    this.getBudgets();
  }

  getTotals(){
    this.transactionService.getTotals().subscribe({
      next: (res) => {
        this.income = res.income;
        this.expenses = res.expenses;
      }
    });
  }


  getTransactions(){
    this.transactionService.getTransactions().subscribe({
      next: (res) => {
        this.transactions = res;
        this.filteredTransaction = res;
        
      }
    });
  }



  updateTotals(){
    this.income = this.filteredTransaction.filter(t => t.type === 'INCOME').reduce((sum,t) => sum + t.amount,0);
    this.expenses = this.filteredTransaction.filter(t => t.type === 'EXPENSE').reduce((sum,t) => sum + t.amount,0);
    this.netIncome = this.income - this.expenses;
  }


  getMonthlyTransactions(){
    if(this.selectedMonth != null){
      this.monthName = this.months.find(m => m.value === this.selectedMonth)?.name || '';
    }
    this.filteredTransaction = this.transactions.filter(t => {
      let matchesMonth = this.selectedMonth != null? new Date(t.date).getMonth() === this.selectedMonth : true;
      return matchesMonth;
    });
    this.updateTotals();
    this.findTotalByCategory();
    this.getMonthlyBudgets();
  }


  getCategories(){
    this.categoryService.getCategories().subscribe({
      next: (res) => {
        this.categories = res;
      }
    })
  }



  findTotalByCategory(){
    this.totals = [];
    for(let cat of this.categories){
      const sum = this.filteredTransaction.filter(t => t.categoryId === cat.id).reduce((sum,t) => sum + t.amount,0);
      if(sum > 0){
        this.totals.push({category:cat.name, total:sum});
      }
    }
  }

  getBudgets(){
    this.budgetService.getBudgets().subscribe({
      next: (res) => {
        this.budgets = res;
      }
    })
  }



  getMonthlyBudgets(){
    this.filteredBudgets = this.budgets.filter(b => {
      let matchesMonth = this.selectedMonth != null ? b.month === this.selectedMonth + 1 : true;
      return matchesMonth;
    });
  }



  getTotalSpent(budget:Budget){
    const totalSpent = this.totals.find(t => t.category === budget.categoryName)?.total || 0;
    return Math.min(Math.round((totalSpent/budget.amount) * 100), 100);
  }


  getBarColor(budget: Budget): string {
      const percentage = this.getTotalSpent(budget);
      if (percentage <= 50) return '#4caf50'; 
      if (percentage <= 70) return '#ffb74d'; 
    return '#f44336'; 
  }


  setBudget(){
    this.router.navigate(['/budgets']);
  }

  

  
  

}