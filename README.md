# Alan Fresco — Portfolio v2

A personal portfolio designed as an interactive 3D bedroom: click the screen to browse my experience, the diplomas for my education, the sheet on the desk for my résumé, and the mailbox to get in touch. Available in French, English and Filipino.

Live: https://alanfresco.vercel.app/

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Three.js

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Structure

```
src/
  app/
    page.tsx              the only page: the 3D bedroom
    layout.tsx            fonts, metadata, intro screen, language of the first render
    api/contact/route.ts  POST endpoint behind the letter box (sends the message with Resend)
    icon.svg              A² favicon
  components/
    Intro.tsx             opening screen shown before the room
    NoteText.tsx          renders a piece of copy, or a dashed "To write" placeholder for drafts
    room/
      Bedroom.tsx         the Three.js scene: camera, hotspots, zoom into each view
      RoomGuide.tsx       newcomer guide and gold labels over the room
      UbuntuDesktop.tsx   the monitor: desktop, top bar, dock, language flags
      AppWindow.tsx       experience windows opened from the dock, with their case-study views
      EducationTimeline.tsx  diplomas view
      ResumePaper.tsx     résumé view and PDF download
      ContactBox.tsx      letter box contact form
      *.ts                3D models and textures (desk, chair, piano, window, letter box, ...)
  data/
    profile.ts            name, role, links, education
    experiences/          one file per dock app: overview text and, optionally, its case study
    note.ts               `fact()` / `todo()` helpers for copy
  i18n/                   languages (fr, en, fil), interface strings, language detection and cookie
public/
  cv/                     the résumé PDFs (French, English) and their preview images
  apps/                   project logos shown in the dock
```

## Editing content

- **Experiences (the screen):** edit the experience's file in `src/data/experiences/`. Each one has
  its stack, links, accent colour and its text in the three languages; logos live in `public/apps/`.
  Adding a `caseStudy` to its text gives the window its Architecture, Decisions and Results views
  (the shape is described in `src/data/experiences/types.ts`; `piloteat.ts` is the example).
- **Education (the diplomas):** edit `education` in `src/data/profile.ts`, most recent first.
- **Résumé (the sheet on the desk):** replace `public/cv/Alan_Fresco_CV.pdf` (French) or
  `public/cv/Alan_Fresco_CV_EN.pdf` (English, also used for Filipino) and regenerate the `.png` of
  the same name from it (the Ghostscript command is in `src/components/room/deskPaper.ts`). Which
  language gets which file is set by `RESUME_PDF` in `src/components/room/ResumePaper.tsx` and
  `PAGE_SRC` in `deskPaper.ts`.
- **Interface text and translations:** `src/i18n/strings.ts`, one block per language. Content that
  differs per language is written as `{ en, fr, fil }`.
- **Contact form (the mailbox):** set `RESEND_API_KEY` and `CONTACT_TO` (optionally `CONTACT_FROM`)
  in `.env.local` and on Vercel. Without them, messages are only printed to the console in development.
