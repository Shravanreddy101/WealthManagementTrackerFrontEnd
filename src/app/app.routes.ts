import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard/dashboard';
import { Transactions } from './transactions/transactions/transactions';
import { Login } from './authentication/login/login';
import { Signup } from './authentication/signup/signup';
import { TransactionForm } from './transactions/transaction-form/transaction-form';
import { Budgets } from './reports/budgets/budgets';


export const routes: Routes = [
    {path: '', component:Login},
    {path: 'dashboard', component:Dashboard},
    {path: 'transactions', component:Transactions},
    {path: 'login', component:Login},
    {path: 'sign-up', component:Signup},
    {path: 'transaction-form', component:TransactionForm},
    {path: 'transaction-form/:id', component: TransactionForm },
    {path: 'budgets', component:Budgets},
];
