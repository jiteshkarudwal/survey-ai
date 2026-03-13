from app.models.schemas import SurveyResult, SurveySubmission


def analyze_personality(submission: SurveySubmission) -> SurveyResult:
    """
    Basic rule-based personality analysis placeholder.

    This function is intentionally isolated so it can later be replaced
    with an AI/LLM call while keeping the FastAPI routes stable.
    """
    score = 0
    for answer in submission.answers:
        if answer.choice in ("Agree", "Strongly agree"):
            score += 2
        elif answer.choice == "Neutral":
            score += 1

    if score >= 5:
        personality_type = "Proactive Planner"
        summary = (
            f"{submission.respondent_name}, you lean towards structure, leadership, "
            "and thoughtful decision making."
        )
    elif score >= 3:
        personality_type = "Balanced Adapter"
        summary = (
            f"{submission.respondent_name}, you balance planning with flexibility and "
            "tend to read the situation before acting."
        )
    else:
        personality_type = "Flexible Explorer"
        summary = (
            f"{submission.respondent_name}, you stay open, go with the flow, and "
            "learn as you go."
        )

    return SurveyResult(id="pending-id", personality_type=personality_type, summary=summary)

