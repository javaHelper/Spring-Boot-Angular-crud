import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api/';

  constructor(private httpClient: HttpClient) {}

  // get all users
  getUsers(): Observable<User[]> {
    return this.httpClient.get<User[]>(this.apiUrl+'users');
  }

  // create user
  createUser(user: FormData): Observable<any>{
    return this.httpClient.post(this.apiUrl+'users', user);
  }

  // get user by id
  getUserById(id: number): Observable<User>{
    return this.httpClient.get<User>(`${this.apiUrl}users/${id}`);
  }

  // Update user
  updateUser(id: number,user: FormData): Observable<any>{
    return this.httpClient.put(`${this.apiUrl}users/${id}`, user);
  }

  // delete user
  deleteUser(id: number): Observable<any>{
    return this.httpClient.delete(`${this.apiUrl}users/${id}`);
  }
}
