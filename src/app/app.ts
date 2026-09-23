import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MyAppService} from './my-app.service';
import {PopupmsgApp} from './my-app/popupmsg-app';
import {HttpClient} from '@angular/common/http';
import {COMPANY_SELECTED} from '../assets/options';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PopupmsgApp],
  templateUrl: './app.html',
  styleUrls: ['./app.css', '../assets/css/loader.css']
})
export class App {
  protected readonly title = signal('laskar-kendo-app');
  htmlElement = document.documentElement;

  constructor(
    public myAppService: MyAppService,
    private http: HttpClient
  ) {
    this.htmlElement.classList.add('dark');
    myAppService.isLoading = true;
    let param = {
      collectionName: 'options',
      query: {tag: 'company', comp_id: COMPANY_SELECTED.comp_id}
    }
    myAppService.isLoading = true;
    this.http.post('/myApp/find-by-query', param,{})
      .subscribe({
        next: (value: any) => {
          myAppService.company = value;
          myAppService.isLoading = false;
        },
        error: error => {
          console.log(error);
        },
        complete: () => {
          myAppService.isLoading = false;
          // console.log('App complete');
        }
      })
  }
}
