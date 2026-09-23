import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TargetTbsApp } from './target-tbs-app';
import { RouterModule } from '@angular/router';
// Kendo UI for Angular modules
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { LabelModule } from '@progress/kendo-angular-label';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import {MyHeader} from "../../my-header";
import {DatePickerComponent} from "@progress/kendo-angular-dateinputs";

@NgModule({
  declarations: [
    TargetTbsApp
  ],
    imports: [
        RouterModule.forChild([
            {path: '', component: TargetTbsApp}
        ]),
        CommonModule,
        ReactiveFormsModule,
        // Kendo UI modules
        InputsModule,
        DropDownsModule,
        LabelModule,
        ButtonsModule,
        MyHeader,
        DatePickerComponent
    ]
})
export class TargetTbsAppModule { }
