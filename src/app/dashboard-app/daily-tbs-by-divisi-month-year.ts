import { Component, OnInit } from '@angular/core';
import {DashboardService} from './dashboard.service';

@Component({
  selector: 'app-daily-tbs-by-divisi-month-year',
  standalone: false,
  template: `
   <section id="grid-container">
     <div class="text-center text-orange-600 fmontserrat-400 ft-monserrat-16 sh-text">MONTHLY
       TBS {{ myDashService.currDate.year }}
       <p>sfvdsc</p>
       <p>sfvdsc</p>
       <p>sfvdsc</p>
       <p>sfvdsc</p>
       <p>sfvdsc</p>
       <p>sfvdsc</p>
     </div>
   </section>
  `,
  styles: ``,
})
export class DailyTbsByDivisiMonthYear implements OnInit{

  constructor(
    public myDashService: DashboardService
  ) { }

  ngOnInit() {

  }
}
