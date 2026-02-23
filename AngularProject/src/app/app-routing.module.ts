import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DemoComponent } from './Pages/demo/demo.component';

const routes: Routes = [
  { path: 'Demo', component: DemoComponent },
  { path: '', redirectTo: 'Demo', pathMatch:'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
