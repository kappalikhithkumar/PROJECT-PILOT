from pydantic import BaseModel



class ProjectOpportunity(BaseModel):
    title: str
    description: str
    target_users: list[str]
    required_skills: list[str]
    technologies: list[str]
    difficulty: str
    estimated_time: str
    core_features: list[str]
    requirements: list[str]
    real_world_usefulness: str
    expected_impact: str


class ProblemAnalysis(BaseModel):
    problem_summary: str
    affected_users: list[str]

    relevance: str
    frequency: str
    impact: str
    software_feasibility: str
    project_potential: str

    possible_causes: list[str]
    possible_solutions: list[str]

    project_opportunities: list[ProjectOpportunity]


class AnalysisResult(BaseModel):
    analyses: list[ProblemAnalysis]