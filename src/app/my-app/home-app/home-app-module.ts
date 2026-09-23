import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyHomeApp } from './my-home-app';
import {RouterModule} from '@angular/router';
import {MyHeader} from '../my-header';



@NgModule({
  declarations: [
    MyHomeApp
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: MyHomeApp}
    ]),
    CommonModule,
    MyHeader
  ]
})
export class HomeAppModule { }
