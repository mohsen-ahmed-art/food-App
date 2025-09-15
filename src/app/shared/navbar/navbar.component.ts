import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  // isAdmin: boolean = true; // هنا تتحقق هل هو أدمن ولا يوزر (مثلاً من login service)

  // get profileLink() {
  //   return this.isAdmin ? '/dashboard/admin/users/profile' : '/dashboard/user/users/profile';
  // }
    get profileLink() {
    const role = localStorage.getItem('role');
    return role === 'SuperAdmin'
      ? '/dashboard/admin/users/profile'
      : '/dashboard/user/profile';
  }
}
