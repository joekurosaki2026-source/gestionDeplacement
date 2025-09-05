import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  constructor(private http: HttpClient) {
    this.getUserEmail();
  }

  userEmail: string;

  getUserEmail() {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail != null) {
      this.userEmail = storedEmail;
    }
  }

  getAllApplicationsPaginated(
    page: number = 0,
    size: number = 10,
    filters?: { name?: string; description?: string; state?: string }
  ): Observable<any> {
    let params = new HttpParams().set('page', page).set('size', size);

    if (filters?.name) {
      params = params.set('name', filters.name);
    }

    if (filters?.description) {
      params = params.set('description', filters.description);
    }

    if (filters?.state) {
      params = params.set('state', filters.state);
    }

    return this.http.get<any>(`${environment.backend.applicationsService}all`, {
      params,
    });
  }
  
}
