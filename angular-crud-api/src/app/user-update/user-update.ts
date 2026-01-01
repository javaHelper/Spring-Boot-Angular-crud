import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../services/user.services';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-update',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './user-update.html',
  styleUrl: './user-update.css'
})
export class UserUpdate implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  userForm: FormGroup;
  selectedFile: File | null = null;
  userId: number = 0;
  existingImageUrl: string | null = null;
  existingImageFilename: string | null = null; // Store the filename
  isLoading = true;
  isSubmitting = false;

  constructor() {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {    
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.userId = +idParam;
      this.loadUserData();
    } else {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  loadUserData(): void {    
    if (!this.userId) {
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

    this.userService.getUserById(this.userId).subscribe({
      next: (user) => {        
        this.userForm.patchValue({
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          email: user.email || ''
        });
        
        // Store both URL and filename
        if (user.profileImage) {
          this.existingImageFilename = user.profileImage;
          this.existingImageUrl = 'http://localhost:8080/uploads/' + user.profileImage;
        }
        
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading user:', error);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      // Don't clear existingImageUrl here - just store the new file
      console.log('New file selected:', file.name);
    } else {
      // If user cancels file selection, keep existing image
      this.selectedFile = null;
    }
  }

  removeImage(): void {
    // Clear both selected file and existing image
    this.selectedFile = null;
    this.existingImageUrl = null;
    this.existingImageFilename = null;
    const fileInput = document.getElementById('profileImage') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
    console.log('Image marked for removal');
  }

  updateUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const formData = new FormData();
    formData.append('firstName', this.userForm.get('firstName')!.value);
    formData.append('lastName', this.userForm.get('lastName')!.value);
    formData.append('email', this.userForm.get('email')!.value);
    
    const password = this.userForm.get('password')!.value;
    if (password) {
      formData.append('password', password);
    }

    if (this.selectedFile) {
      // User selected a new file
      formData.append('image', this.selectedFile, this.selectedFile.name);
      console.log('New image will be uploaded');
    } else if (this.existingImageUrl === null && this.existingImageFilename === null) {
      // User clicked "Remove Image" - send a flag to backend to remove image
      formData.append('removeImage', 'true');
      console.log('Existing image will be removed');
    }
    // If neither condition is met, keep existing image as is

    console.log('Updating user ID:', this.userId);
    
    this.userService.updateUser(this.userId, formData).subscribe({
      next: (response) => {
        console.log('User updated successfully');
        this.router.navigate(['/users']);
      },
      error: (error) => {
        console.error('Error updating user:', error);
        alert('Error updating user. Please try again.');
        this.isSubmitting = false;
      }
    });
  }

  // Helper getters
  get firstName() { return this.userForm.get('firstName'); }
  get lastName() { return this.userForm.get('lastName'); }
  get email() { return this.userForm.get('email'); }
  get password() { return this.userForm.get('password'); }
}