import { Injectable } from '@angular/core';
import   DemoData from '../assets/DemoData.json'
@Injectable({
  providedIn: 'root'
})
export class DemoDataService {

  private data: any[] = [...(DemoData as any)];

  getAll() {
    return this.data;
  }

  add(user: any) {
    user.id = Date.now();
    this.data.push(user);
  }

  update(user: any) {
    const index = this.data.findIndex(u => u.id === user.id);
    this.data[index] = user;
  }

  delete(id: any) {
    this.data = this.data.filter(u => u.id == id);
  }

}
