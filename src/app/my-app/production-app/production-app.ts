import { Component } from '@angular/core';
import {MyAppService} from '../../my-app.service';
import {DrawerMode} from '@progress/kendo-angular-layout';
import {dashboardOutlineIcon, gearsIcon, homeIcon} from '@progress/kendo-svg-icons';
import {Router} from '@angular/router';

@Component({
  selector: 'app-production-app',
  standalone: false,
  templateUrl: './production-app.html',
  styleUrl: './production-app.css',
})
export class ProductionApp {
  expandMode: DrawerMode = 'overlay';
  expanded = false;
  public header: string = 'Production Menu New';
  drawerItems = [
    { text: 'Home', svgIcon: homeIcon, route: ['/home'] },
    { separator: true},
    { text: 'Dashboard', svgIcon: homeIcon, route: ['/production', 'dashboard'], selected: true },
    { separator: true},
    { text: 'Update Daily Panen', svgIcon: gearsIcon, route: ['/production', 'daily-panen'] },
    // { text: 'Update Daily Panen New', svgIcon: gearsIcon, route: ['/production', 'daily-panen-new'] },
    { separator: true},
    { text: 'Target & Realisasi TBS', svgIcon: dashboardOutlineIcon, route: ['/production', 'target-tbs'] },
    { text: 'Delivery TBS', svgIcon: dashboardOutlineIcon, route: ['/production', 'delivery-tbs'] },
    { text: 'Delivery TBS - Pihak ke III', svgIcon: dashboardOutlineIcon, route: ['/phk3'] },
  ];

  constructor(
    private router: Router,
    public myAppService: MyAppService,
  ) {
    console.log('production-app');
    myAppService.isLoading = false;
    this.router.navigate(['/production', 'dashboard']);
  }

  onSelect(event: any): void {
    this.myAppService.isLoading = true;
    this.expanded = false;
    this.router.navigate( event.item.route);
  }

}
