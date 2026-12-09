---
# Copy to src/content/people/<firstname-lastname>.md   (or: npm run new -- person "Full Name")
# PRIVACY: nothing is published until consent.profile is true. Never add email or phone (the site rejects them).
# Roll numbers go in private/roll-numbers.yaml (never uploaded) unless the student agrees to show it.
name: "Full Name"
category: undergraduate        # undergraduate | msc | phd | postdoc   (phd/postdoc sections are switched off in src/data/lab.ts)
status: current                # current | alumni   ← change to alumni when they finish
visibility: public             # public | hidden    ← hidden = never shown anywhere
consent:
  profile: false               # true only after the person agrees to be listed
  photo: false                 # true only after they agree to their photo being shown
  rollNumber: false            # true only if they agree to show their roll number
# photo: /images/people/<file>.jpg
programme: "B.Sc. in Computer Science and Engineering"
# position: "Postdoctoral Researcher"         # postdocs
# institution: "Northern University of Bangladesh"
session: "2024–25"
period: { start: "2025" }      # add end: "2026" for alumni
title: "Thesis or project title"
supervisor: "Md. Abde Mannaf"
# coSupervisor: ""
interests: []
# currentStatus: "Project in progress"
# previousAffiliation: ""      # postdocs
# link: https://…              # personal profile (shown only with consent.profile)
# alumni:                      # when status: alumni
#   completed: 2026
#   currentPosition: ""
#   currentInstitution: ""
#   currentLink: https://…
# rollNumber: ""               # only with consent.rollNumber: true
order: 100
---
