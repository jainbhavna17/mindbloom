from __future__ import annotations

import json
import os
import re
from pathlib import Path
from textwrap import wrap
from uuid import uuid4

from dotenv import load_dotenv
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

try:
    import google.generativeai as genai
except Exception:  # pragma: no cover - optional dependency at runtime
    genai = None


BASE_DIR = Path(__file__).resolve().parent
GENERATED_DIR = BASE_DIR / "generated"
GENERATED_DIR.mkdir(exist_ok=True)

load_dotenv(BASE_DIR / ".env")

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
if GOOGLE_API_KEY and genai is not None:
    genai.configure(api_key=GOOGLE_API_KEY)


def _slugify(value: str) -> str:
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", value.lower()).strip("-")
    return slug or "content"


def _extract_json_blob(text: str) -> dict | None:
    match = re.search(r"\{.*\}", text, flags=re.DOTALL)
    if not match:
        return None
    try:
        return json.loads(match.group(0))
    except json.JSONDecodeError:
        return None


def _description_bullets(description: str, fallback: list[str]) -> list[str]:
    parts = [part.strip(" -\n\r\t") for part in re.split(r"[.\n]", description) if part.strip()]
    if not parts:
        return fallback
    return parts[:4]


def _generate_with_gemini(prompt: str) -> dict | None:
    if not GOOGLE_API_KEY or genai is None:
        return None

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        response = model.generate_content(prompt)
        text = getattr(response, "text", "") or ""
        return _extract_json_blob(text)
    except Exception:
        return None


def build_presentation_content(topic: str, description: str, grade_level: str) -> dict:
    prompt = f"""
Return valid JSON only with this shape:
{{
  "title": "string",
  "summary": "string",
  "slides": [
    {{"title": "string", "bullets": ["string", "string", "string"], "speaker_notes": "string"}}
  ]
}}

Create exactly 3 educational slides for:
Topic: {topic}
Grade level: {grade_level}
Additional context: {description or "None"}
Use short classroom-ready bullet points and simple language.
"""
    generated = _generate_with_gemini(prompt)
    if generated and isinstance(generated.get("slides"), list) and len(generated["slides"]) >= 3:
        return {
            "title": generated.get("title") or f"{topic} Learning Slides",
            "summary": generated.get("summary") or f"Classroom-ready slides about {topic}.",
            "slides": [
                {
                    "title": slide.get("title") or f"{topic} Slide",
                    "bullets": [str(item) for item in slide.get("bullets", [])][:4] or [f"Learn about {topic}"],
                    "speaker_notes": slide.get("speaker_notes") or "",
                }
                for slide in generated["slides"][:3]
            ],
        }

    bullets = _description_bullets(
        description,
        [
            f"Understand what {topic} means in everyday learning.",
            f"See the main parts of {topic} clearly.",
            f"Connect {topic} to a simple classroom example.",
        ],
    )
    return {
        "title": f"{topic} Explorer",
        "summary": f"A 3-slide teaching deck for {grade_level} learners.",
        "slides": [
            {
                "title": f"What Is {topic}?",
                "bullets": bullets[:3],
                "speaker_notes": f"Introduce {topic} in a friendly, concrete way for {grade_level}.",
            },
            {
                "title": f"How {topic} Works",
                "bullets": [
                    f"Break {topic} into simple steps or parts.",
                    f"Highlight one visual example linked to {topic}.",
                    "Ask one quick comprehension question.",
                ],
                "speaker_notes": "Pause after each bullet and check understanding.",
            },
            {
                "title": f"Try It Yourself",
                "bullets": [
                    f"Name one thing you learned about {topic}.",
                    f"Match {topic} to a real-life situation.",
                    "End with a short recap and confidence boost.",
                ],
                "speaker_notes": "Wrap up with an activity and a recap.",
            },
        ],
    }


def build_worksheet_content(topic: str, description: str, grade_level: str) -> dict:
    bullets = _description_bullets(
        description,
        [
            f"Review the key idea of {topic}.",
            f"Practice {topic} using matching and short answers.",
            "Finish with one reflection question.",
        ],
    )
    return {
        "title": f"{topic} Worksheet",
        "summary": f"Practice sheet for {grade_level}.",
        "sections": [
            "Warm Up\n- Write one thing you already know.\n- Circle the most important idea.",
            f"Guided Practice\n- {bullets[0]}\n- {bullets[1] if len(bullets) > 1 else f'Explain one fact about {topic}.'}",
            f"Independent Practice\n- Draw or label something related to {topic}.\n- {bullets[2] if len(bullets) > 2 else 'Answer one short question in a full sentence.'}",
            "Reflection\n- What was easy?\n- What do you want to learn next?",
        ],
    }


def build_story_content(topic: str, description: str, grade_level: str) -> dict:
    prompt = f"""
Return valid JSON only with this shape:
{{
  "title": "string",
  "paragraphs": ["string", "string", "string", "string"]
}}

Write a short educational story for:
Topic: {topic}
Grade level: {grade_level}
Additional context: {description or "None"}
Use simple, warm language suitable for a child.
"""
    generated = _generate_with_gemini(prompt)
    if generated and isinstance(generated.get("paragraphs"), list) and generated["paragraphs"]:
        return {
            "title": generated.get("title") or f"The {topic} Story",
            "summary": f"A short story that teaches {topic}.",
            "paragraphs": [str(p).strip() for p in generated["paragraphs"][:6] if str(p).strip()],
        }

    return {
        "title": f"The {topic} Adventure",
        "summary": f"A short story that teaches {topic}.",
        "paragraphs": [
            f"On a bright morning, Maya and Arun began a classroom adventure about {topic}. Their teacher promised that by the end of the lesson, {topic} would feel simple and familiar.",
            f"They looked for {topic} in the world around them and noticed examples hiding in ordinary places. Each discovery helped them connect the lesson to something real, not just something written on the board.",
            f"When they got stuck, they slowed down and asked one small question at a time. That made {topic} feel less overwhelming and much easier to understand.",
            f"By the end of the day, they could explain {topic} in their own words and even teach a friend. Learning worked best because they explored, imagined, and practiced along the way.",
        ],
    }


def _add_slide(prs: Presentation, title: str, bullets: list[str], speaker_notes: str) -> None:
    slide = prs.slides.add_slide(prs.slide_layouts[6])

    background = slide.background.fill
    background.solid()
    background.fore_color.rgb = RGBColor(245, 248, 255)

    title_box = slide.shapes.add_textbox(Inches(0.6), Inches(0.5), Inches(8.5), Inches(0.8))
    title_frame = title_box.text_frame
    title_frame.clear()
    title_paragraph = title_frame.paragraphs[0]
    title_paragraph.text = title
    title_paragraph.font.size = Pt(26)
    title_paragraph.font.bold = True
    title_paragraph.font.color.rgb = RGBColor(25, 54, 110)

    body_box = slide.shapes.add_textbox(Inches(0.8), Inches(1.6), Inches(7.2), Inches(3.8))
    body_frame = body_box.text_frame
    body_frame.word_wrap = True
    body_frame.clear()

    for index, bullet in enumerate(bullets):
        paragraph = body_frame.paragraphs[0] if index == 0 else body_frame.add_paragraph()
        paragraph.text = bullet
        paragraph.level = 0
        paragraph.font.size = Pt(20)
        paragraph.font.color.rgb = RGBColor(38, 38, 38)
        paragraph.space_after = Pt(10)

    accent_box = slide.shapes.add_textbox(Inches(8.3), Inches(1.6), Inches(1.2), Inches(3.8))
    accent_frame = accent_box.text_frame
    accent_frame.clear()
    accent_paragraph = accent_frame.paragraphs[0]
    accent_paragraph.text = "MindBloom"
    accent_paragraph.font.size = Pt(20)
    accent_paragraph.font.bold = True
    accent_paragraph.font.color.rgb = RGBColor(83, 140, 255)
    accent_paragraph.alignment = PP_ALIGN.CENTER

    notes_text_frame = slide.notes_slide.notes_text_frame
    notes_text_frame.text = speaker_notes


def create_presentation_file(content: dict) -> str:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    for slide in content["slides"]:
        _add_slide(prs, slide["title"], slide["bullets"], slide.get("speaker_notes", ""))

    filename = f"{_slugify(content['title'])}-{uuid4().hex[:8]}.pptx"
    file_path = GENERATED_DIR / filename
    prs.save(file_path)
    return filename


def _build_pdf(path: Path, title: str, sections: list[str]) -> None:
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "MindBloomTitle",
        parent=styles["Title"],
        textColor=colors.HexColor("#19366E"),
        fontSize=22,
        leading=28,
        spaceAfter=18,
    )
    body_style = ParagraphStyle(
        "MindBloomBody",
        parent=styles["BodyText"],
        fontSize=11,
        leading=16,
        spaceAfter=10,
    )

    doc = SimpleDocTemplate(str(path), pagesize=letter, leftMargin=0.8 * inch, rightMargin=0.8 * inch)
    story = [Paragraph(title, title_style), Spacer(1, 0.15 * inch)]

    for section in sections:
        text = section.replace("\n", "<br/>")
        story.append(Paragraph(text, body_style))
        story.append(Spacer(1, 0.08 * inch))

    doc.build(story)


def create_worksheet_file(content: dict) -> str:
    filename = f"{_slugify(content['title'])}-{uuid4().hex[:8]}.pdf"
    file_path = GENERATED_DIR / filename
    _build_pdf(file_path, content["title"], content["sections"])
    return filename


def create_story_file(content: dict) -> str:
    filename = f"{_slugify(content['title'])}-{uuid4().hex[:8]}.pdf"
    file_path = GENERATED_DIR / filename
    wrapped_paragraphs = ["<br/>".join(wrap(paragraph, 110)) for paragraph in content["paragraphs"]]
    _build_pdf(file_path, content["title"], wrapped_paragraphs)
    return filename
