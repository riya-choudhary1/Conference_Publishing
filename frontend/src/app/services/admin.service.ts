import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';
import { Observable, forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http:HttpClient) { }

  getDataFromStage(stage: number) 
  {
   return this.http.get(`${baseUrl}/files/count/${stage}`);
  }
  getStageWithDomain(domain: string, stage: number): Observable<any> {
    return this.http.get<any>(`${baseUrl}/domain/${domain}/stage/${stage}`);
  }

  getProgressApplicaion(domain: string, stages: number[]): Observable<any> {
    const requests: Observable<any>[] = [];
    stages.forEach(stage => {
      const request = this.http.get<any>(`${baseUrl}/domain/${domain}/stage/${stage}`);
      requests.push(request);
    });
    return forkJoin(requests);
  }


  getPaginatedFilesByDomain( page: number, size: number, domain: string,): Observable<any> {
    return this.http.get<any>(`${baseUrl}/files/paginated-by-domain?page=${page}&size=${size}&domain=${domain}`);
  }
  getFileByFormId(formId:any)
  {
    return this.http.get<any>(`${baseUrl}/filesById/${formId}`);
  }
}
