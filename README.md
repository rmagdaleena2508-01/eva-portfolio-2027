# Eva Rajendran, portfolio 2027

**Live site: https://eva-portfolio-2027.vercel.app**

Every change pushed to `main` goes live there on its own within about a minute.

## What's on the site now

- **Homepage hero:** "I'm Eva, a software engineer who became a GTM Product Manager somewhere along the way", with Eva's photo next to her name.
- **Skill tags:** Go-to-market, Prototyping and User Research, each with its own small animated icon.
- **Top bar:** Home, About, Experience and Projects, plus a More menu (its arrow turns down when opened) with Tech stack, Contact and Blog. Each has its own icon. Below it: the email (click to copy) and the live time in Dublin, Ireland.
- **Moving details:** a ruler that slides with the mouse, and a "YOU" cursor that follows the pointer.
- **Phones:** a Menu button opens the links.
- **About Me:** a second screen below the hero, lined up with the headline's edges. The title is there; the text is still to come.
- **Experience:** a third screen in the same column, with its title. The text is still to come.
- **Privacy page:** at the bottom of the homepage.

## Coming next

- The About Me and Experience text.
- The Projects, Tech stack and Blog sections (those links don't go anywhere yet).

## Privacy and safety

- No cookies, no tracking and no ads.
- Fonts are served from this site, so visitors' browsers don't contact Google.
- The email address is not written in the page code, which keeps it away from spam bots.
- Photos are resized and have hidden data (like location) removed before upload.
- AI crawlers are asked to stay out (`robots.txt`), and security headers are set in `vercel.json`.

## Run it on your computer

It's plain HTML, CSS and JavaScript, so there's nothing to install.

```bash
python3 -m http.server 8970
```

Then open http://localhost:8970.

To add a new photo: `python3 tools/prep_photo.py path/to/photo.jpg` (needs Pillow). The result goes in `images/`.
