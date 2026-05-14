import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class PublisherService {

  constructor(private http:HttpClient) { }
  
  fetchDomainCount(){
    return this.http.get(`${baseUrl}/publisher/counts`);
  }
  fetchPaperCounts(){
    return this.http.get(`${baseUrl}/publisher/app`);
  }
  getDetailList(id: any) {
    return this.http.get(`${baseUrl}/publisher/getDetailsBYPaperId/${id}`,id);
  }
  findPapersByStageThree(){
    return this.http.get(`${baseUrl}/publisher/list`);
  }
  getReviewerData(id:any){
    return this.http.get(`${baseUrl}/publisher/getDetails/${id}`,id);
  }
  updatestageByPaperID(paper : any ){
    return this.http.post(`${baseUrl}/publisher/updatestageByPaperID`, paper)
  }

}
