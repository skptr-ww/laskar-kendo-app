import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotAllowedApp } from './not-allowed-app';
import {RouterModule} from '@angular/router';



@NgModule({
  declarations: [
    NotAllowedApp
  ],
  imports: [
    RouterModule.forChild([
      { path: '', component: NotAllowedApp}
    ]),
    CommonModule
  ]
})
export class NotAllowedAppModule { }
