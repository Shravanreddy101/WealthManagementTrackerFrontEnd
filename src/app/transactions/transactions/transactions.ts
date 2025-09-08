import { Component, OnInit } from '@angular/core';
import { TransactionDTO, TransactionService } from '../../services/transaction.service';
import { Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';




interface IncomeExpense {
    income: number;
    expenses:number;
  }

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: './transactions.html',
  styleUrls: ['./transactions.scss']
})
export class Transactions implements OnInit {

  constructor(private transactionService:TransactionService, private categoryService:CategoryService, private router:Router, private snackBar:MatSnackBar){}

  transactions: TransactionDTO[] = [];
  filteredTransactions: TransactionDTO[] = [];
  categories: any = [];

  filterType: string = '';
  filterCategory: string = '';

  income: number = 0;
  expenses: number = 0;

  lessThanAmount: number | null = null;
  greaterThanAmount: number | null = null;



  selectedMonth: number | null = null;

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
      this.getTransactions();
      this.getTotals();
      this.getCategories();
  }


  getCategories(){
          this.categoryService.getCategories().subscribe({
            next: (res) => {
              this.categories = res;
            }
          });
        }


  addTransaction(){
    this.router.navigate(['/transaction-form']);
  }


  getTotals(){
    this.transactionService.getTotals().subscribe({
      next:(res:IncomeExpense) =>{
        this.income = res.income;
        this.expenses = res.expenses;
      }
    });
  }


  getTransactions(){
    this.transactionService.getTransactions().subscribe({
      next: (res) => {
        this.transactions = res;
        this.filteredTransactions = res;
      }
    });
  }

  resetFilter(){
    this.filterType = '';
    this.filterCategory = '';
    this.filteredTransactions = this.transactions;
    this.selectedMonth = null;
    this.getTotals();
  }


  toggleButton(value:string){
    if(this.filterCategory === value){
      this.filterCategory = '';
    }
    else{
      this.filterCategory = value;
    }
    this.applyFilter();
  }



  updateTotals(){
    this.income = this.filteredTransactions.filter(t => t.type === 'INCOME').reduce((sum,t) => sum + t.amount!, 0);
    this.expenses = this.filteredTransactions.filter(t => t.type === 'EXPENSE').reduce((sum,t) => sum + t.amount!, 0);
  }


  applyFilter(){
    this.filteredTransactions = this.transactions.filter(t => {
      let matchesType = this.filterType ? t.type === this.filterType : true;
      let matchesCategory = this.filterCategory ? t.newCategoryName === this.filterCategory : true;
      let matchesMonth = this.selectedMonth != null ? new Date(t.date).getMonth() === this.selectedMonth : true;
      let matchesLess = this.lessThanAmount ? t.amount <= this.lessThanAmount : true;
      let matchesGreater = this.greaterThanAmount ? t.amount >= this.greaterThanAmount : true;
      return matchesType && matchesCategory && matchesMonth && matchesLess && matchesGreater;
    });

    this.updateTotals();
  }



  deleteTransaction(id:number){
    this.transactionService.deleteTransaction(id).subscribe({
      next: () => {
        this.snackBar.open("Transaction Delete Successfully", "Close", {duration:5000});
        this.getTransactions();
        this.getTotals();
      },
      error: (err) => {
        this.snackBar.open("Error Deleting Transaction", "Close", {duration:5000});
      }
    })
  }


  editTransaction(id:number){
    this.router.navigate(['/transaction-form', id]);
  }




}
