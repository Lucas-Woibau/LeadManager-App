import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ILead {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  dateCreated: Date;
  suburb: string;
  category: string;
  description: string;
  price: number;
  status: number;
}

export interface ILeadResponse {
  data: ILead[];
  isSuccess: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class LeadsService {
  private apiUrl = 'https://localhost:7229/api/leads';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ILeadResponse> {
    return this.http.get<ILeadResponse>(this.apiUrl);
  }

  accept(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/accept`, {});
  }

  decline(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/decline`, {});
  }
}
