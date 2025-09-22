import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IssueService } from '../issue-service';
import { Issue } from '../issue';
import { Router } from '@angular/router';

@Component({
  selector: 'app-issues-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './issues-list.html',
  styleUrl: './issues-list.css'
})
export class IssuesList implements OnInit {
  issues: Issue[] = [];
  filteredIssues: Issue[] = [];
  searchTerm = '';
  statusFilter = '';
  priorityFilter = '';
  assigneeFilter = '';
  sortBy = 'updatedAt';
  sortOrder: 'asc' | 'desc' = 'desc';
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  statuses = ['open', 'in_progress', 'closed'];
  priorities = ['low', 'medium', 'high'];

  constructor(private issueService: IssueService, private router: Router) { }

  ngOnInit(): void {
    this.loadIssues();
  }

  loadIssues(): void {
    this.issueService.getIssues(
      this.searchTerm || undefined,
      this.statusFilter || undefined,
      this.priorityFilter || undefined,
      this.assigneeFilter || undefined,
      this.sortBy,
      this.sortOrder,
      this.currentPage,
      this.pageSize
    ).subscribe({
      next: (issues) => {
        this.issues = issues;
        this.filteredIssues = issues;
        // Since backend handles pagination, assume all are returned for simplicity
        this.totalPages = Math.ceil(this.issues.length / this.pageSize);
      },
      error: (error) => console.error('Error loading issues', error)
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadIssues();
  }

  onFilter(): void {
    this.currentPage = 1;
    this.loadIssues();
  }

  onSort(column: string): void {
    if (this.sortBy === column) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }
    this.loadIssues();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadIssues();
  }

  viewIssue(issue: Issue): void {
    this.router.navigate(['/issue', issue.id]);
  }

  editIssue(issue: Issue): void {
    // For simplicity, navigate to edit, but since no edit route, perhaps open modal or something
    // For now, just log
    console.log('Edit issue', issue);
  }

  createIssue(): void {
    // Navigate to create form, but for simplicity, perhaps a modal
    console.log('Create issue');
  }
}
