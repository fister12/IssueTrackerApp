export interface Issue {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignee?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateIssue {
  title: string;
  status: string;
  priority: string;
  assignee?: string;
  description?: string;
}
