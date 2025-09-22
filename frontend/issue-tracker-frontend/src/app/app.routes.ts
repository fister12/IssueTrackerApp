import { Routes } from '@angular/router';
import { IssuesList } from './issues-list/issues-list';
import { IssueDetail } from './issue-detail/issue-detail';

export const routes: Routes = [
  { path: '', redirectTo: '/issues', pathMatch: 'full' },
  { path: 'issues', component: IssuesList },
  { path: 'issue/:id', component: IssueDetail }
];
