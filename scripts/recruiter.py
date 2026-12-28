"""Build both static recruiter PDFs from the site's typed resume modules."""

import json
from pathlib import Path
from subprocess import check_output

from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase.pdfmetrics import registerFont, stringWidth
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = A4
LEFT, RIGHT = 46, WIDTH - 46
INK, BODY, MUTED, ACCENT = "#142238", "#243349", "#46576B", "#006563"
registerFont(TTFont("Vera", "Vera.ttf"))
registerFont(TTFont("Bold", "VeraBd.ttf"))


def dates(item):
    start, end = item["start"], item["end"]
    return start if start == end else f"{start} - {end}"


def render(data, language):
    de = language == "de"
    path = ROOT / "public" / data["pdf"].lstrip("/")
    pdf = Canvas(str(path), pagesize=A4, invariant=True, lang=language)
    pdf.setTitle(f'{data["name"]} | {data["about"]}')
    pdf.setAuthor(data["name"])
    pdf.setCreator(data["name"])
    pdf.setSubject("Lebenslauf" if de else "Curriculum vitae")
    y = HEIGHT - 60

    def line(text, size, font="Vera", color=BODY, x=LEFT, right=""):
        pdf.setFont(font, size)
        pdf.setFillColor(color)
        pdf.drawString(x, y, text)
        end = x + stringWidth(text, font, size)
        limit = RIGHT
        if right:
            pdf.setFont("Vera", 10)
            pdf.setFillColor(MUTED)
            pdf.drawRightString(RIGHT, y, right)
            limit -= stringWidth(right, "Vera", 10) + 8
        if end > limit:
            raise ValueError(f"Line too wide: {text}")
        return end

    def paragraph(text, bullet=False):
        nonlocal y
        x = LEFT
        if bullet:
            line("•", 11, color=MUTED)
            x += 14
        size, leading = (10.5, 13.5) if pdf.getPageNumber() == 1 else (11, 15.25)
        for row in simpleSplit(text, "Vera", size, RIGHT - x):
            line(row, size, x=x)
            y -= leading

    def heading(text):
        nonlocal y
        y -= 11
        line(text.upper(), 11, "Bold", ACCENT)
        y -= 21

    def finish(number):
        nonlocal y
        if y < 46:
            raise ValueError(f"{path.name} page {number} overflows by {46 - y:.1f} pt")
        y = 30
        line(data["name"], 9, color=MUTED, right=f"{number} / 2")
        pdf.showPage()

    line(data["name"], 27, "Bold", INK, right=data["location"])
    y -= 24
    line(data["about"], 15, "Bold", ACCENT)
    y -= 22
    contact = data["contact"]
    social = {entry["name"]: entry["url"] for entry in contact["social"]}
    x = LEFT
    for url in (
        "mailto:" + contact["email"],
        social["LinkedIn"],
        social["GitHub"],
        data["personalWebsiteUrl"],
    ):
        label = (
            url.removeprefix("mailto:")
            .removeprefix("https://")
            .removeprefix("www.")
            .rstrip("/")
        )
        end = line(label, 9.5, color=ACCENT, x=x)
        pdf.linkURL(url, (x, y - 3, end, y + 10), thickness=0)
        x = end + 15

    y -= 25
    paragraph(data["profile"])
    heading("Berufserfahrung" if de else "Experience")
    for role in data["work"]:
        line(role["company"], 12.5, "Bold", INK, right=dates(role))
        y -= 16
        line(role["title"], 10.5, "Bold", MUTED)
        y -= 16
        for part in role["description"].splitlines():
            paragraph(part)
            y -= 3
        y -= 8

    heading("Technologien" if de else "Technical skills")
    paragraph(", ".join(data["skills"]))
    heading("Ausbildung" if de else "Education")
    for school in data["education"]:
        line(school["degree"], 10.5, "Bold", INK, right=dates(school))
        y -= 17
        paragraph(school["school"])
    finish(1)

    y = HEIGHT - 45
    heading("Ausgewählte Kundenprojekte" if de else "Selected client projects")
    for project in data["projects"]:
        if project.get("kind") != "client":
            continue
        line(project["title"], 13, "Bold", INK, right=project.get("period"))
        y -= 18
        stack = [tag for tag in project["techStack"] if tag not in ("Team Lead", "App")]
        line(", ".join(stack), 10, color=MUTED)
        y -= 17
        if "details" in project:
            for detail in project["details"]:
                paragraph(detail, bullet=True)
                y -= 3
        else:
            paragraph(project["description"])
        y -= 13

    heading("Eigene Projekte" if de else "Personal projects")
    for project in data["projects"]:
        if project.get("kind") == "personal":
            end = line(project["title"], 11.5, "Bold", INK)
            if link := project.get("link"):
                x = end + 12
                end = line(link["label"], 10, color=ACCENT, x=x)
                pdf.linkURL(link["href"], (x, y - 3, end, y + 10), thickness=0)
            y -= 17
            paragraph(project["description"])
            y -= 9
    finish(2)
    pdf.save()
    print(path.relative_to(ROOT))


if __name__ == "__main__":
    source = """
        import { RESUME_DATA as en } from './src/data/resume-data.ts';
        import { RESUME_DATA_DE as de } from './src/data/resume-data.de.ts';
        console.log(JSON.stringify({en, de}));
    """
    resumes = check_output(
        ["node", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--input-type=module", "-e", source],
        cwd=ROOT,
    )
    for language, data in json.loads(resumes).items():
        render(data, language)
