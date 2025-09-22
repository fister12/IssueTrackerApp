import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IssueService } from '../issue-service';
import { Issue } from '../issue';

@Component({
  selector: 'app-issue-detail',
  imports: [CommonModule],
  templateUrl: './issue-detail.html',
  styleUrl: './issue-detail.css'
})
export class IssueDetail implements OnInit {
  issue: Issue | null = null;

  constructor(private route: ActivatedRoute, private issueService: IssueService) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.issueService.getIssue(id).subscribe({
        next: (issue) => this.issue = issue,
        error: (error) => console.error('Error loading issue', error)
      });
    }
  }
}
