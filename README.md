# Himanshu's Portfolio

Next.js + Tailwind + Framer Motion. Live at https://portfolio-himanshu-iub.vercel.app

## Editing content

All content lives in `data/` as JSON. There is no CMS and no API. Edit a file, commit, push to `master`, and Vercel redeploys automatically.

| File | What it controls |
|------|------------------|
| `data/profile.json` | Name, hero role, typewriter lines, About paragraphs, contact details, resume path |
| `data/experience.json` | Experience cards, shown in array order (put the newest first) |
| `data/education.json` | Education cards, in array order |
| `data/skills.json` | `skills`: the Skills grid in order with a level (Core, Proficient or Familiar). `icons`: the image for every technology name used anywhere on the site |
| `data/projects.json` | Project slides, in array order |
| `data/socials.json` | Header social links |

Images live in `public/images/` (`tech/`, `orgs/`, `projects/`, `profile/`). The resume is `public/Himanshu_Resume.pdf`.

To show a technology icon on an experience or project, its name must exist in the `icons` map of `data/skills.json`.

## Running locally

```bash
npm install
npm run dev
```
