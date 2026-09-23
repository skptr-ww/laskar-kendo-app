import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'not-allowed', loadChildren: () => import('./my-app/not-allowed-app/not-allowed-app-module').then(m => m.NotAllowedAppModule)},
  { path: "login", loadChildren: () => import('./login-app/login-app-module').then(m => m.LoginAppModule)  },
  { path: "home", loadChildren: () => import('./my-app/home-app/home-app-module').then(m => m.HomeAppModule)},
  { path: 'dashboard', loadChildren: () => import('./dashboard-app/dashboard-app-module').then(m => m.DashboardAppModule)},
  { path: 'update-pemanen', loadChildren: () => import('./my-app/data-pemanen-app/data-pemanen-app-module').then(m => m.DataPemanenAppModule)},
  { path: 'ha-statement', loadChildren: () => import('./my-app/ha-statement-app/ha-statement-app-module').then(m => m.HaStatementAppModule)},
  { path: 'new-curah-hujan', loadChildren: () => import('./my-app/new-curah-hujan-app/new-curah-hujan-module').then(m => m.NewCurahHujanModule)},
  { path: 'curah-hujan', loadChildren: () => import('./my-app/curah-hujan-app/curah-hujan-app-module').then(m => m.CurahHujanAppModule)},
  { path: 'pihak-3', loadChildren: () => import('./my-app/datasupplier-tbs-app/datasupplier-tbs-app-module').then(m => m.DatasupplierTbsAppModule)},
  { path: 'production', loadChildren: () => import('./my-app/production-app/production-app-module').then(m => m.ProductionAppModule)},
  { path: 'phk3', loadChildren: () => import('./my-app/tbs-phk-tiga/tbs-phk-tiga-module').then(m => m.TbsPhkTigaModule)},
  { path: 'update-produksi', loadChildren: () => import('./my-app/update-produksi-pks/update-produksi-pks-module').then(m => m.UpdateProduksiPksModule)},
  { path: 'sales-kontrak', loadChildren: () => import('./my-app/sales-kontrak-app/sales-kontrak-app-module').then(m => m.SalesKontrakAppModule)},
  { path: 'delivery-sales-kontrak-new', loadChildren: () => import('./my-app/sales-kontrak-delivery-new-app/sales-kontrak-delivery-new-app-module').then(m => m.SalesKontrakDeliveryNewAppModule)},
  { path: 'sales-invoice', loadChildren: () => import('./my-app/sales-kontrak-invoice-app/sales-kontrak-invoice-app-module').then(m => m.SalesKontrakInvoiceAppModule)},
  // { path: 'update-produksi', loadChildren: () => import('./my-app/data-laporan-produksi-app/data-laporan-produksi-app-module').then(m => m.DataLaporanProduksiAppModule)}
];
