import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Issue, CreateIssue } from './issue';

@Injectable({
  providedIn: 'root'
})
export class IssueService {
  private apiUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) { }

  getIssues(
    search?: string,
    status?: string,
    priority?: string,
    assignee?: string,
    sortBy?: string,
    sortOrder?: string,
    page?: number,
    pageSize?: number
  ): Observable<Issue[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (status) params = params.set('status', status);
    if (priority) params = params.set('priority', priority);
    if (assignee) params = params.set('assignee', assignee);
    if (sortBy) params = params.set('sort_by', sortBy);
    if (sortOrder) params = params.set('sort_order', sortOrder);
    if (page) params = params.set('page', page.toString());
    if (pageSize) params = params.set('page_size', pageSize.toString());

    return this.http.get<Issue[]>(`${this.apiUrl}/issues`, { params });
  }

  getIssue(id: string): Observable<Issue> {
    return this.http.get<Issue>(`${this.apiUrl}/issues/${id}`);
  }

  createIssue(issue: CreateIssue): Observable<Issue> {
    return this.http.post<Issue>(`${this.apiUrl}/issues`, issue);
  }

  updateIssue(id: string, issue: Issue): Observable<Issue> {
    return this.http.put<Issue>(`${this.apiUrl}/issues/${id}`, issue);
  }
}
