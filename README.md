# lukelaitw.github.io

Source of my personal website, https://lukelaitw.github.io. It is a Next.js site exported as static HTML and deployed to GitHub Pages by GitHub Actions on every push to `master`.

## Local development

Requires Node.js 20.9 or later (CI uses Node 22).

```bash
npm install
npm run dev       # http://localhost:3000 with hot reload
npm run lint      # ESLint
npm run build     # static export into out/
npm run check     # structural checks on out/
npm run preview   # serve out/ at http://localhost:3000 (needs python3)
```

## Editing content

Page content lives in `src/content/`, and components in `src/components/` handle layout. A few fixed strings live elsewhere: section headings and small labels (such as "Advisor:" and the footer text) in `src/components/`, nav labels in `src/app/page.tsx`, and the page title and search/social description in `src/app/layout.tsx`. Update that description when the bio in `profile.tsx` changes.

| File | Content |
| --- | --- |
| `profile.tsx` | Name, intro paragraphs, and the Email / CV / GitHub / LinkedIn links. Each link names an icon from `src/components/Icon.tsx`. |
| `news.tsx` | News items, newest first |
| `publications.ts` | Publications. The section and its nav link appear once this list is non-empty. |
| `research.ts` | Research positions |
| `contributions.tsx` | One entry per repository, most recent merge first. Set `repo` to `owner/repository`. List each PR in `prs` as `{ number: 123, merged: "YYYY-MM-DD" }`, newest first. |
| `projects.ts` | Projects. Image thumbnails are 720×448 WebP files in `public/images/projects/`; the BLE app uses an inline SVG illustration (`kind: "ecg"`). A thumbnail with `full` opens that larger, uncropped image (WebP, up to 1600 px wide, in `public/images/projects/full/`) when clicked. Strip metadata such as EXIF from photos before adding them. |
| `education.ts` | Education, newest first. School logos are WebP files in `public/images/schools/`, about 160 px on the long side, with transparent backgrounds. |
| `skills.ts` | Skills |

To add an entry, copy an existing object in the relevant file and edit it:

- **News:** add `{ date: "Mon YYYY", text: "..." }` at the top of `news.tsx`. Keep dates short. Wrap the text in `<>...</>` to use `<b>` or links.
- **Publication:** add an object to `publications.ts` following the commented example. Write your name exactly as `Yu-Heng Lai` in `authors` so it is shown in bold.
- **Project:** add an object to `projects.ts`. Image thumbnails need a non-empty `alt`.
- **Education:** add an object to `education.ts`. `logo` is optional; without it the entry keeps its indent.

Run `npm run build && npm run check` before pushing. To guard against an unpublished name, run `FORBIDDEN_TERMS="<name>" npm run check`; the check fails if the name (case-insensitive) appears in any text file in `out/` (.html, .txt, .js, .css, .json, .svg, .xml). The deploy workflow runs the same check with the `FORBIDDEN_TERMS` repository secret (comma-separated; change it with `gh secret set FORBIDDEN_TERMS`), so a push that would publish the name fails before deploying. Neither check reads the CV PDF, so check that as described under Updating the CV.

## Updating the CV

The site serves `public/cv/Yu-Heng_Lai_CV.pdf`. Use the public research CV at `../Resume:CV/Research/resume_research_web.pdf`, which omits the phone number. Keep the public filename stable so existing CV links continue to work.

After changing the resume:

1. Edit `../Resume:CV/Research/resume_research_web.tex` and compile it from its directory with `pdflatex resume_research_web.tex`.
2. Check that the PDF is one page. Use `pdftotext`, `pdfinfo`, and `pdfinfo -url` to confirm that the text, metadata, and link targets contain no phone numbers, `tel:` links, or unpublished project names.
3. Copy `../Resume:CV/Research/resume_research_web.pdf` to `public/cv/Yu-Heng_Lai_CV.pdf`.
4. Run `npm run build` and `npm run check` before deployment; the build also updates the copy in `out/cv/`.

## Deployment

`.github/workflows/deploy.yml` runs `npm ci`, lint, build, and check, then deploys `out/` to GitHub Pages. The repository's Pages source must be set to "GitHub Actions".
