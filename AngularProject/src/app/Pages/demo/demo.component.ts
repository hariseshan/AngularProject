import { Component, OnInit } from '@angular/core';
import { DemoDataService } from '../../../Service/demo-data.service'

@Component({
  selector: 'app-demo',
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.css'
})
export class DemoComponent implements OnInit {


  users: any[] = [];

  userForm = {
    id: null,
    name: '',
    age: null,
    department: ''
  };

  isEdit = false;

  constructor(private userService: DemoDataService) { }

  ngOnInit(): void {
    this.users = this.userService.getAll();
  }

  submit() {
    if (this.isEdit) {
      this.userService.update(this.userForm);
    } else {
      this.userService.add(this.userForm);
    }
    this.reset();
    this.users = this.userService.getAll();
  }

  edit(user: any) {
    this.userForm = { ...user };
    this.isEdit = true;
  }

  delete(id: any) {
    this.userService.delete(id);
    this.users = this.userService.getAll();
  }

  reset() {
    this.userForm = {
      id: null,
      name: '',
      age: null,
      department: ''
    };
    this.isEdit = false;
  }
}
