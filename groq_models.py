from pydantic import BaseModel, Field
from enum import Enum

class Rating(str, Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"

class Frequency(str, Enum):
    DAILY = "Daily"
    WEEKLY = "Weekly"
    MONTHLY = "Monthly"
    OCCASIONAL = "Occasional"


class ProjectOpportunity(BaseModel):
    title: str
    description: str
    target_users: list[str]

class ProblemAnalysis(BaseModel):
    problem_summary: str
    affected_users: list[str]
    relevance: Rating
    impact: Rating
    frequency: Frequency
    software_feasibility: Rating
    project_potential: Rating
    possible_causes: list[str]
    possible_solutions: list[str]
    project_opportunities: list[ProjectOpportunity] = Field(max_length=2)


