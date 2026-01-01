// In user.model.ts
export class User {
  id: number = 0;
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  profileImage: string = ''; // This might be just filename or full path
  active: boolean = true;
  
  // Add a method to get full image URL
  getImageUrl(): string {
    if (!this.profileImage) 
      return '';
    
    // If it's already a full URL, return as is
    if (this.profileImage.startsWith('http')) {
      return this.profileImage;
    }
    
    // If it's just a filename, construct the URL
    return `http://localhost:8080/api/images/${this.profileImage}`;
  }
}