from datetime import datetime
from typing import List

from pydantic import BaseModel, Field


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    username: str | None = None


class UserBase(BaseModel):
    username: str


class UserCreate(UserBase):
    password: str


class User(UserBase):
    id: int


class SurveyQuestion(BaseModel):
    id: str
    text: str
    options: List[str]


class SurveyAnswer(BaseModel):
    question_id: str
    choice: str


class SurveySubmission(BaseModel):
    respondent_name: str = Field(..., min_length=1)
    age: int | None = None
    answers: List[SurveyAnswer]


class SurveySummary(BaseModel):
    id: str
    created_at: datetime
    personality_type: str


class SurveyResult(BaseModel):
    id: str
    personality_type: str
    summary: str


class PaginatedSurveyResponse(BaseModel):
    items: List[SurveySummary]
    total: int
    page: int
    page_size: int

