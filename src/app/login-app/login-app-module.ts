import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyLoginApp } from './my-login-app';
import {RouterModule} from '@angular/router';
import {ReactiveFormsModule} from '@angular/forms';



@NgModule({
  declarations: [
    MyLoginApp
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: MyLoginApp}
    ]),
    CommonModule,
    ReactiveFormsModule
  ]
})
export class LoginAppModule { }
