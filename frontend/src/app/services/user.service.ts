import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http:HttpClient) { }

  public addUser(user: any) {
    return this.http.post(`${baseUrl}/user/`, user);
  }
  public addreviewer(user:any)
  {
    return this.http.post(`${baseUrl}/reviewer/`, user)
  }
   public getUser(): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/user/all`);
  }
}
