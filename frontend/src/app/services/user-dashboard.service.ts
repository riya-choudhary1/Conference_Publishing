import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class UserDashboardService {

  constructor(private http:HttpClient) { 

  }
  
  public addFile(formData:any) {
    return this.http.post(`${baseUrl}/upload-file`, formData);
  }

  public getFile(userId:any)
  {
return this.http.get(`${baseUrl}/file/${userId}`,userId);
  }
}