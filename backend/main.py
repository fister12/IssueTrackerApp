from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "http://localhost:51616"],  # Add your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data model
class Issue(BaseModel):
    id: str
    title: str
    status: str
    priority: str
    assignee: Optional[str] = None
    description: Optional[str] = None
    createdAt: datetime
    updatedAt: datetime

class CreateIssue(BaseModel):
    title: str
    status: str
    priority: str
    assignee: Optional[str] = None
    description: Optional[str] = None

# In-memory storage
issues_db = []

# Sample data
sample_issues = [
    Issue(
        id=str(uuid.uuid4()),
        title="Fix login bug",
        status="open",
        priority="high",
        assignee="John Doe",
        description="Users cannot log in with correct credentials",
        createdAt=datetime.now(),
        updatedAt=datetime.now()
    ),
    Issue(
        id=str(uuid.uuid4()),
        title="Add dark mode",
        status="in_progress",
        priority="medium",
        assignee="Jane Smith",
        description="Implement dark mode theme",
        createdAt=datetime.now(),
        updatedAt=datetime.now()
    )
]
issues_db.extend(sample_issues)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/issues", response_model=List[Issue])
def get_issues(
    search: Optional[str] = Query(None, description="Search by title"),
    status: Optional[str] = Query(None, description="Filter by status"),
    priority: Optional[str] = Query(None, description="Filter by priority"),
    assignee: Optional[str] = Query(None, description="Filter by assignee"),
    sort_by: Optional[str] = Query("updatedAt", description="Sort by field"),
    sort_order: Optional[str] = Query("desc", description="Sort order: asc or desc"),
    page: int = Query(1, ge=1, description="Page number"),
    page_size: int = Query(10, ge=1, le=100, description="Page size")
):
    filtered_issues = issues_db.copy()
    
    # Search
    if search:
        filtered_issues = [i for i in filtered_issues if search.lower() in i.title.lower()]
    
    # Filters
    if status:
        filtered_issues = [i for i in filtered_issues if i.status == status]
    if priority:
        filtered_issues = [i for i in filtered_issues if i.priority == priority]
    if assignee:
        filtered_issues = [i for i in filtered_issues if i.assignee == assignee]
    
    # Sorting
    reverse = sort_order == "desc"
    if sort_by == "title":
        filtered_issues.sort(key=lambda x: x.title, reverse=reverse)
    elif sort_by == "status":
        filtered_issues.sort(key=lambda x: x.status, reverse=reverse)
    elif sort_by == "priority":
        filtered_issues.sort(key=lambda x: x.priority, reverse=reverse)
    elif sort_by == "assignee":
        filtered_issues.sort(key=lambda x: (x.assignee or ""), reverse=reverse)
    elif sort_by == "updatedAt":
        filtered_issues.sort(key=lambda x: x.updatedAt, reverse=reverse)
    else:
        filtered_issues.sort(key=lambda x: x.updatedAt, reverse=reverse)
    
    # Pagination
    start = (page - 1) * page_size
    end = start + page_size
    paginated_issues = filtered_issues[start:end]
    
    return paginated_issues

@app.get("/issues/{issue_id}", response_model=Issue)
def get_issue(issue_id: str):
    for issue in issues_db:
        if issue.id == issue_id:
            return issue
    raise HTTPException(status_code=404, detail="Issue not found")

@app.post("/issues", response_model=Issue)
def create_issue(issue_data: CreateIssue):
    issue = Issue(
        id=str(uuid.uuid4()),
        title=issue_data.title,
        status=issue_data.status,
        priority=issue_data.priority,
        assignee=issue_data.assignee,
        description=issue_data.description,
        createdAt=datetime.now(),
        updatedAt=datetime.now()
    )
    issues_db.append(issue)
    return issue

@app.put("/issues/{issue_id}", response_model=Issue)
def update_issue(issue_id: str, updated_issue: Issue):
    for i, issue in enumerate(issues_db):
        if issue.id == issue_id:
            updated_issue.id = issue_id
            updated_issue.createdAt = issue.createdAt
            updated_issue.updatedAt = datetime.now()
            issues_db[i] = updated_issue
            return updated_issue
    raise HTTPException(status_code=404, detail="Issue not found")