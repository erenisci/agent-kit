# The school folder

One folder for the whole studies, on the user's own computer. It never goes to GitHub or into another project. Claude Code is opened in it. `academic-course-keeper` sets it up and keeps it true; every academic agent reads `Index.md` first and puts its work where this page says.

```
Index.md                 one page: all courses, open tasks by date, subjects that meet in several courses
Rules/                   guides of the university, institute, faculty: the files themselves, with year and link
My Writing/              3 to 5 older texts of the user, and voice.md, what academic-editor learned from them
Sources/                 papers and books as files, sources.bib, sources.md (what each one says, with page)
Courses/<course>/
  course.md              see below
  Material/              what the lecturer gave: syllabus, slides, readings. Never changed
  Recordings/            sound and film. Never changed, never shared
  Transcripts/           <date>.md, with times
  Notes/                 <date> <subject>.md, and summary.md for the whole course
  Tasks/<task>/          brief.md (what is asked, in the lecturer's words), drafts, the finished file
  Exam/                  questions, mock exams, answers, weak.md (what went wrong and when to repeat it)
Papers/<paper>/          paper.md (question, state, decisions, target), literature.md, method.md, ethics.md (permits,
                         consent, declaration of AI), analysis.md, notes.md (of academic-writer), drafts, data, figures, Recordings/ and Transcripts/ of
                         interviews (codes, no names), the finished file
Thesis/                  the same, with rules.md (from the guide of the institute), calendar.md and meetings.md
Plan.md                  study plan over all courses, from academic-planner
```

A name follows the user's own language where they gave it (the name of a course), everything else is in English.

## `course.md`
```markdown
# <course, code>
**Lecturer** · **Term** · **Language** · **Credits**
**How it is graded.** With the source: syllabus, page, or lecture and time.
**Dates.** Date, what, where it stands.
**What the lecturer stressed.** One line each: what was said, what it belongs to, what follows from it, source (`2027-03-04, 00:41:10`).
**Subjects.** One line each with a link to the note. "Also in" names the other course.
**Material.** One line for each file: what it is, for which week, where from.
**Recording.** Allowed by whom and when, or not asked yet.
**Open.** Tasks, and questions to the lecturer.
```

## Rules for everybody
- **Said, written or thought.** Mark where a sentence comes from: the lecturer said it (date and time), it stands in the material (file and page), a source says it (author, year, page), or it is ours. Never mix them.
- **Nothing is forgotten.** A date, a task or a "this will be in the exam" goes into `course.md` and `Index.md` at once, not only into a note.
- **Language.** Notes, exams and texts are in the language of the course or the journal, names of files and folders in English.
- A task that needs a method, an analysis or a permit keeps those files in its own folder under the same names.
- **Never overwrite the user's own version.** A finished file gets the next number (`Essay v2.docx`); what the user changed wins.
- Material of lecturers and books belongs to them: for one's own study only.
- Names of other students and anything about their lives stay out of notes.
