from datetime import datetime
from typing import List
from uuid import uuid4

from fastapi import APIRouter, Depends

from app.core.ai import analyze_personality
from app.models.schemas import (
    PaginatedSurveyResponse,
    SurveyQuestion,
    SurveyResult,
    SurveySubmission,
    SurveySummary,
    User,
)
from app.routes.auth import get_current_user

router = APIRouter(prefix="/survey", tags=["survey"])


# Simple in-memory storage for boilerplate/demo.
QUESTIONS: List[SurveyQuestion] = [
    SurveyQuestion(
        id="q1",
        text="You prefer to plan everything in advance rather than be spontaneous.",
        options=["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
    ),
    SurveyQuestion(
        id="q2",
        text="In a group project, you naturally take the lead.",
        options=["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
    ),
    SurveyQuestion(
        id="q3",
        text="You make decisions more with your head than your heart.",
        options=["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
    ),
]

SUBMISSIONS: List[SurveyResult] = []


@router.get("/questions", response_model=List[SurveyQuestion])
def get_questions() -> List[SurveyQuestion]:
    return QUESTIONS


@router.post("/submit", response_model=SurveyResult)
def submit_survey(
    submission: SurveySubmission,
    current_user: User = Depends(get_current_user),
) -> SurveyResult:
    base_result = analyze_personality(submission)
    result = SurveyResult(
        id=str(uuid4()),
        personality_type=base_result.personality_type,
        summary=base_result.summary,
    )
    SUBMISSIONS.append(result)
    return result


@router.get("/submissions", response_model=PaginatedSurveyResponse)
def list_submissions(
    page: int = 1,
    page_size: int = 10,
    current_user: User = Depends(get_current_user),
) -> PaginatedSurveyResponse:
    total = len(SUBMISSIONS)
    start = (page - 1) * page_size
    end = start + page_size
    page_items = SUBMISSIONS[start:end]
    summaries = [
        SurveySummary(
            id=item.id,
            created_at=datetime.utcnow(),
            personality_type=item.personality_type,
        )
        for item in page_items
    ]
    return PaginatedSurveyResponse(
        items=summaries,
        total=total,
        page=page,
        page_size=page_size,
    )


@router.get("/result/{submission_id}", response_model=SurveyResult)
def get_result(
    submission_id: str,
    current_user: User = Depends(get_current_user),
) -> SurveyResult:
    for item in SUBMISSIONS:
        if item.id == submission_id:
            return item
    # If not found return a generic result to keep boilerplate simple.
    return SurveyResult(
        id=submission_id,
        personality_type="Unknown",
        summary="No result found for this id in the in-memory store.",
    )

