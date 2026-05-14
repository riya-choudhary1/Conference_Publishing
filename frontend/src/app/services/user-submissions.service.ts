import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { UserSubm } from './user-subm';

@Injectable({
  providedIn: 'root'
})
export class UserSubmissionsService {

  constructor(private httpClient: HttpClient) { }

  getFileDetails() :Observable<UserSubm[]>{
    return this.httpClient.get<UserSubm[]>(`${baseUrl}/getfiles`);
  
}
}