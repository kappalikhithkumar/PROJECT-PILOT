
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
    problem_connection: str
    project_overview: str
    target_users: list[str]
    possible_features: list[str]
    possible_approaches: list[str]
    learning_opportunities: list[str]
    expected_impact: str
    challenges_to_consider: list[str]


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
