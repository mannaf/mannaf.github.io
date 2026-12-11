---
# A section of an MIT-style course site.
# Copy to src/content/teaching/course-pages/<course-file-name>/<section>.md, e.g. course-pages/math-2103/syllabus.md
# The section appears in the course menu automatically. Order is fixed:
# Syllabus · Calendar · Readings · Lecture Notes · Recitations · Assignments · Mathlets · Exams · Video Lectures
course: math-2103          # the course file name (without .md)
section: video-lectures          # syllabus | calendar | readings | lecture-notes | recitations | assignments | mathlets | exams | video-lectures
title: "Problem Sets"    # optional: a different menu label for this section
# summary: "One line shown at the top of the section"
draft: false
---

Write the section in Markdown. Tables work well, for example a calendar:

| Lec # | Topics | Key dates |
|---|---|---|
| 1 | [Matrices – introduction](https://www.youtube.com/watch?v=EABJBCvUV_w) | |
| 2 | Matrix operations | Problem set 1 out |

Link files you put in public/files/teaching/<course>/, e.g. [Problem set 1 (PDF)](/files/teaching/math-2103/ps1.pdf).
A YouTube link on its own line becomes a video player (useful for Video Lectures).
