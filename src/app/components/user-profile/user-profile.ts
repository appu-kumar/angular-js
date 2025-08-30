import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserList } from '../../interfaces/userList';

@Component({
  selector: 'gt-user-profile',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile implements OnInit {
  name: string = 'Arun srivastava';
  visibility: boolean = false;
  numberOfBooks: number = 10;
  UserList: UserList[] = [
    {
      totalUser: 10,
      userType: 'admin',
      users: [
        {
          name: 'Raju Prasad',
          id: 1,
          mobileNumber: 9891,
          dept: 'PMS',
          manager: 'Sonal Yadav',
          salary: 24.5,
          employmentType: 'full time',
        },
        {
          name: 'Appu Kumar',
          id: 2,
          mobileNumber: 9891,
          dept: 'recruit',
          manager: 'Akash Mishra',
          salary: 30.67,
          employmentType: 'full time',
        },
      ],
    },
  ];

  constructor() {}

  ngOnInit(): void {
    console.log('called');
  }

  getUsers() {
    this.visibility = !this.visibility;
  }
}
