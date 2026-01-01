import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../services/user.services';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './user-create.html',
  styleUrl: './user-create.css'
})
export class UserCreate {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);

  userForm: FormGroup;
  selectedFile: File | null = null;

  constructor() {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  createUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    
    // Append form values exactly as backend expects
    formData.append('firstName', this.userForm.get('firstName')!.value);
    formData.append('lastName', this.userForm.get('lastName')!.value);
    formData.append('email', this.userForm.get('email')!.value);
    formData.append('password', this.userForm.get('password')!.value);

    // IMPORTANT: Use 'image' (not 'profileImage') to match backend API
    if (this.selectedFile) {
      // The third parameter (filename) is optional but good to include
      formData.append('image', this.selectedFile, this.selectedFile.name);
    }

    this.userService.createUser(formData).subscribe({
      next: () => {
        this.router.navigate(['/users']);
      },
      error: (error) => {
        console.error('Error creating user:', error);
        // Handle error appropriately
      }
    });
  }

  // Helper getters for template
  get firstName() { return this.userForm.get('firstName'); }
  get lastName() { return this.userForm.get('lastName'); }
  get email() { return this.userForm.get('email'); }
  get password() { return this.userForm.get('password'); }
}