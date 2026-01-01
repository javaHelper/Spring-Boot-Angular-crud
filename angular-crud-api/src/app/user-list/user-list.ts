import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { User } from '../models/user.model';
import { UserService } from '../services/user.services';
import { Router, RouterLink, RouterModule } from "@angular/router";
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit, OnDestroy {
[x: string]: any;
  users: User[]= [];
  private destroy$ = new Subject<void>();

  constructor(private userService: UserService, 
              private cdr: ChangeDetectorRef,
              private router: Router){ }

  ngOnInit(): void {
    this.getUsers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getUsers() {
    this.userService.getUsers()
      .pipe(takeUntil(this.destroy$))  // Prevent memory leaks
      .subscribe({
        next: (data) => {
          console.log('Data received, first item:', data[0]);

          // Debug each user's profileImage
        data.forEach((user: User, index: number) => {
          console.log(`User ${index} - ID: ${user.id}, ProfileImage:`, user.profileImage);
        });

          this.users = data;
          this.cdr.detectChanges();
        }
      });
  }

  deleteUser(id: any){
    this.userService.deleteUser(id).subscribe(() => {
      this.getUsers();
    });
  }

  editUser(id: number){
   // this.router.navigate([`/users/edit/${id}`]);
   this.router.navigate(['/users/edit', id]);
  }
}
