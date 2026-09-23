import {Component} from '@angular/core';
import {MyAppService} from '../../my-app.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-my-home-app',
  standalone: false,
  templateUrl: './my-home-app.html',
  styleUrl: './my-home-app.css',
})

export class MyHomeApp {
  public header: string = 'Home App';
  public isSalesKontrakOpen: boolean = false;


  constructor(
    private myAppService: MyAppService,
    private router: Router
  ) {
    myAppService.isLoading = false;
    myAppService.CekUser;
  }

  ToggleSalesKontrak(): void {
    this.isSalesKontrakOpen = !this.isSalesKontrakOpen;
  }


  ClickRouter(options: 'sales-invoice' | 'delivery-sales-kontrak-new' |'delivery-sales-kontrak' | 'sales-kontrak' | 'update-produksi'|'dashboard' | 'production' | 'ha-statement' | 'update-pemanen' | 'curah-hujan' | 'curah-hujan-new' | 'new-curah-hujan' | 'pihak-3' ) {
      switch (options) {
        case 'dashboard':
          this.router.navigate(['/dashboard']);
          break;
        case 'production':
          this.router.navigate(['/production', 'dashboard']);
          break;
        case 'ha-statement':
          this.router.navigate(['/ha-statement']);
          break;
        case 'update-produksi':
          this.router.navigate(['/update-produksi']);
          break;
        case 'update-pemanen':
          this.router.navigate(['/update-pemanen']);
          break;
        case 'curah-hujan':
          this.router.navigate(['/curah-hujan']);
          break;
        case 'curah-hujan-new':
          this.router.navigate(['/curah-hujan-new']);
          break;
        case 'new-curah-hujan':
          this.router.navigate(['/new-curah-hujan']);
          break;
        case 'pihak-3':
          this.router.navigate(['/pihak-3']);
          break;
        case 'sales-kontrak':
          this.router.navigate(['/sales-kontrak']);
          break;
        case 'delivery-sales-kontrak':
          this.router.navigate(['/delivery-sales-kontrak']);
          break;
        case 'delivery-sales-kontrak-new':
          this.router.navigate(['/delivery-sales-kontrak-new']);
          break;
        case 'sales-invoice':
          this.router.navigate(['/sales-invoice']);
          break;


      }
    this.myAppService.isLoading = true;
    // setTimeout(() => {
    //   this.myAppService.isLoading = false;
    // }, 500);

  }

  public OnClickProductionNew() {
    this.myAppService.isLoading = true;
    this.router.navigate(['/production-new']);
  }

  public OnClickMyProduction() {
    // this.myAppService.isLoading = true;
    this.router.navigate(['/my-production']);
  }

}
