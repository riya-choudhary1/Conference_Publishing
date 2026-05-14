import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class ReviewerService {

  constructor(private http: HttpClient) { }

  getAllReviewers(): Observable<any[]> {
    return this.http.get<any[]>(`${baseUrl}/reviewer/all`);
  }

  approveReviewer(id:any){
return this.http.post(`${baseUrl}/reviewer/approve/${id}`,id);
  }

  getFile(fileName: string): Observable<Blob> {
    return this.http.get(`${baseUrl}/files/${fileName}`, { responseType: 'blob' });
  }
  

  getEmployeesList() :Observable<Employee[]>{
    return this.http.get<Employee[]>(`${baseUrl}/allFiles`);
  }

  

  getFilesById(formId: any): Observable<any> {
    return this.http.get<any>(`${baseUrl}/filesById/${formId}`);
  }

  updateDataReviewer(reviewer: any): Observable<any> { ////Agar error throw kare toh observable hata 
    // dena bs or any bhi saath me hata
    return this.http.post(`${baseUrl}/reviewer/updateDataReviewer`,reviewer);
  }

  updatePaper(formId:any,reviewer:any)
  {
    return this.http.put(`${baseUrl}/reviewer/update/${formId}`,reviewer);
  }

  fetchLists() {
    return this.http.get<any[]>(`${baseUrl}/threads`);
  }
}