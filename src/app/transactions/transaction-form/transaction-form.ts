import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router} from '@angular/router';
import { createTransactionDTO, TransactionDTO, TransactionService } from '../../services/transaction.service';
import { CategoryService } from '../../services/category.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';


@Component({
  selector: 'app-transaction-form',
  imports: [FormsModule, CommonModule,MatSnackBarModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.scss'
})
export class TransactionForm implements OnInit{

  constructor(private transactionService: TransactionService, private categoryService:CategoryService ,private router:Router, private route:ActivatedRoute, private snackBar:MatSnackBar){}
        id?:number;
        type: 'INCOME' | 'EXPENSE' = 'INCOME';
        amount: number | null = null;
        description : string = '';
        date : string = '';
        categoryId? : number;
        newCategoryName : string = '';

        selectedCategory: boolean = false;

        categories: any = [];


        ngOnInit(){
            this.route.params.subscribe(params => {
              this.id = +params['id'];
              if(this.id){
                this.loadTransaction(this.id);
              }
            });
            this.getCategories();
        }



        getCategories(){
          this.categoryService.getCategories().subscribe({
            next: (res) => {
              this.categories = res;
            }
          });
        }


        onCategoryNameChange(){
          if (this.newCategoryName && this.newCategoryName.trim() !== '') {
              this.categoryId = undefined;
          }
        }


        onCategoryRadioChange(){
          if (this.categoryId != null) {
              this.newCategoryName = '';
          }
        }


        createTransaction():void{
          if(this.amount === null){
            alert("Please Enter Amount")
            return;
          }

          let transaction: createTransactionDTO = {
            amount : this.amount,
            type : this.type,
            description: this.description,
            date: this.date,
            categoryId : this.categoryId,
            newCategoryName : this.newCategoryName
          }
          
          this.transactionService.createTransaction(transaction).subscribe({
            next: (res) => {
              transaction = res;
              console.log("Transaction Logged Sucessfully", res);
              this.router.navigate(['/dashboard']);
            },
            error: (err) => {
              console.error("Transaction couldn't be logged", err);
            }
          });
        }


        loadTransaction(id:number){
          this.transactionService.getTransactionById(id).subscribe(transaction => {
            this.type = transaction.type;
            this.amount = transaction.amount;
            this.description = transaction.description || '';

            const dateObj = new Date(transaction.date);
            this.date = dateObj.toISOString().split('T')[0];
            
            this.categoryId = transaction.categoryId;
          });
        }


        updateTransaction(){
          let updatedTransaction: TransactionDTO = {
            id: this.id!,
            amount:this.amount!,
            type:this.type,
            date:this.date,
            description:this.description,
            categoryId:this.categoryId
          }

          this.transactionService.updateTransaction(updatedTransaction).subscribe({
            next:() => {
              this.router.navigate(['/transactions']);
              this.snackBar.open("Transaction Updated!", "Close", {duration:5000});
            },
            error: (err) => {
              this.snackBar.open("Error updating transaction", "Close", {duration:5000});
            }
          });
        }


        onSubmit(){
          if(this.id){
            this.updateTransaction();
          }
          else{
            this.createTransaction();
          }
        }


        toggleButton(value:number){
          if(this.categoryId === value){
            this.categoryId = undefined;
          }
          else{
            this.categoryId = value;
          }
        }


  

}
