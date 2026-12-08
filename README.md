# Eva Rajendran, portfolio 2027

**Live site: https://eva-portfolio-2027.vercel.app**

## 1. What this is

A personal portfolio site for my client, Evangelina (Eva) Rajendran, a software engineer turned go-to-market product manager at IBM, based in Dublin. It shows her journey and her thinking to the people she works with and the people she might work with next.

## 2. The brief

Eva needed a portfolio that tells her story: a software engineer who moved into go-to-market product work. Her journey is long. She has moved through several roles and picked up new skills in each one, and she wanted all of it presented well, not crammed in. She wanted visitors to feel how her journey actually went, and to see how she thinks.

Her audience:

- **Colleagues at IBM**, inside and outside her own team.
- **The startup ecosystem:** founders, operators and investors she meets.
- **Hiring managers and recruiters** looking at her next move.
- **Peers and friends** in product and go-to-market roles.

## 3. Where the look came from

I went through hundreds of portfolios, shortlisted the ones that fit what Eva needed, and did a vibe check with her before building. She approved the direction first.

The main reference is [Kush Bothra's portfolio](https://www.kushbothra.com). I studied its homepage closely. I measured its spacing, type sizes, colours and how things move, then rebuilt it in my own code with Eva's content. I did not copy its code, its font files or its images.

## 4. Design decisions & why

| What I did | Why | Where it came from |
|---|---|---|
| Kept the reference's homepage layout: hand-written "hey folks!", one big serif sentence with a photo inside it, coloured skill tags below. | Eva loves it. Before this, she had prototyped a similar pattern with AI, and it looked like AI slop. This was the only direction that felt like it had a real human touch. | Borrowed from the reference |
| Wrote the headline as "I'm Eva, a software engineer who became a GTM Product Manager somewhere along the way." | It tells her whole career change in one sentence. | Sentence shape borrowed, words are Eva's |
| Put Eva's real photo inside the headline, cropped to face and shoulders. | Cropped tight so her face still reads at the small size the headline allows. | Placement borrowed, crop is my own |
| Set the headline in Roboto Serif (weight 400, optical size 40, grade 50). Before this it was Literata 500. | I wanted the exact same font as the reference. I traced it to AC Honey Bee Serif by Will Albin-Clark, a paid font, so I couldn't use its file. I measured its letter widths, x-height, cap height and stroke weight, scored about 90 free serif fonts against those numbers, and Roboto Serif came out closest. Size, letter spacing (-0.06em) and word gaps now match the reference too. | My own call |
| Widened the space between words to match the reference. | Eva's headline felt squeezed, like text in a tight room. Measuring showed her word gaps were half the reference's (9px vs 19px). Now both are 19px. <details><summary><b>Click to compare before and after</b></summary><br><b>Before</b><br><img src="readme-assets/word-spacing-before.webp" alt="Headline before: words packed tightly together" width="480"><br><b>After</b><br><img src="readme-assets/word-spacing-after.webp" alt="Headline after: wider gaps between words" width="480"></details> | My own measurement |
| Showed live Dublin time where the reference shows its own local time. | Eva lives and works in Dublin. | Pattern borrowed, location is Eva's |
| Added a map pin with "Dublin, Ireland" next to the clock. | Eva works in Dublin, Ireland, so the page says where she is. | My own call |
| Skill tags are Go-to-market, Prototyping and User Research. | These are Eva's skills. | Tag style borrowed, content is Eva's |
| Removed the reference's award line under the tags, but kept its empty space. | The award belongs to the reference's owner. Keeping the space stops everything else from moving. | My own call |
| Made the "YOU" cursor sit exactly on the pointer, with no lag. | My first version eased behind the mouse and felt slow. The reference tracks the pointer instantly. | Borrowed from the reference |
| The page opens with the same sequence as the reference, timed from its own CSS. Words of the headline rise one by one (every 35ms), then the photo and flower pop in, then "hey folks!" tilts in, then the skill badges rise one by one, then the email and clock row fades in, and last the top bar and ruler slide down at about 2 seconds. Long underlined phrases rise as one piece so their underline stays whole. Visitors who turn off motion see everything at once. | I wanted the opening to feel exactly like the reference: "I'm Eva" first, then the line, then the icons, then the menu. | Borrowed from the reference |
| The small picture in "somewhere ✿ along the way" is a sunflower on a green stem with a leaf: a yellow pointed head with a brown middle, drawn as flat solid shapes like the rest of the icons. It replaced a blocky yellow flower. I picked it from six options, three sunflowers and three roses. | _[Why: to fill in]_ | My own call |
| The ruler under the top bar slides with the mouse at one fifth of its speed. | A static ruler doesn't catch the eye. When it moves with the cursor, visitors think "oh, something is moving there, that's interesting". I want that moment of attention. | Borrowed from the reference |
| Top menu: Home, About, Experience, Projects, then a More menu with Tech stack, Contact and Blog. | This order explains Eva's journey clearly. We agreed on it together in a meeting. | Menu style borrowed, sections are my own |
| The More arrow points right and turns down when it opens. | I've seen it in top designers' portfolios, and people have stopped using it. I wanted to bring it back. I love the moment it turns down when you click it. | My own call, from a pattern I'd seen before |
| Gave the menu links the reference's exact spacing (16px padding, 16px icons, uppercase mono labels). | So the menu feels the same as the rest of the page. | Borrowed from the reference |
| Showed the menu links on screens 810px and wider, and a Menu button on phones. | On a narrower laptop window, the About link was hidden behind a Menu button that did nothing. | My own call |
| About Me, Experience and Projects sit in the same column as the headline: its widest line sets the left and right edges. | So the next screens continue the same layout instead of starting a new one. | My own call |
| "About Me" uses the headline's font, with "Me" about a fifth smaller. | A big "Me" reads as pride. A smaller one reads as humble, and that fits Eva. | My own call |
| About Me tells her story by city: Chennai (computer science at Anna University and IEEE, from volunteer to chair and global ambassador), Cork (her master's and her first business ideas), Dublin (engineer to founder to IBM, and hosting The Lifetech Show), then "Right now" (her GTM product manager role at IBM, and the book she's also reading). Each city is a small grey label on the left with a few plain sentences on the right. Every fact comes from her current site, eva-rajendran.vercel.app, except Anna University, which I added myself. | _[Why: to fill in]_ | My own call |
| In Experience, each job shows the company logo on the left inside a tilted, hand-drawn square, with the story on the right. | The logo sits on the left because it looks better to the eye there than on the right. The "hey folks!" greeting is handwritten, so a hand-drawn square around the logo carries that same feeling down the page. | My own call |
| The hand-drawn square draws itself the moment the logo scrolls into view, whether you are scrolling down or back up. The pen starts at the top-left corner and goes anti-clockwise: down, across the bottom, up the right side and back along the top. A lighter second pass follows. Once a square leaves the screen it is wiped, so it draws again the next time you reach it. With motion turned off, the square is already drawn. | _[Why: to fill in]_ | My own call |
| A wobbly hand-drawn line runs from each job's square down into the next one: Amdocs to Grabspace, Grabspace to Founders, Founders to Teddlo, Teddlo to IBM, and on to any job added later. The last job has no line. It is darker in some places and lighter in others. It is drawn by the scroll, one time, from top to bottom. Each line waits until the square above it has finished drawing, then the pen follows your scroll down to the next square. Once a line is drawn, it stays drawn. Scrolling back up leaves the lines as they are, so only the squares move then. | People can't draw a perfectly straight line. A slightly wiggly one feels like a real hand drew it, and it leads the eye from one chapter of her journey to the next. Scrolling down and scrolling up each get their own motion, so the site never feels static and visitors' eyes don't get bored. I tried redrawing the line on every scroll down, then settled on drawing it once, the first time you scroll past it. | My own call |
| The Amdocs entry tells her two roles in a few short, plain sentences, not her full LinkedIn list. | A portfolio can't hold every bullet point. Simple words say what she built and how it changed her, and anyone can read them. | My own call |
| Grabspace, Founders Talent Accelerator and Teddlo are written the way startup founders tell their story: the problem, what she built, who backed it, and the proof (Microsoft's $100k in credits, 50+ users interviewed, 40+ founders met, a co-founder found, 10 pilot agreements, €300,000 in credits). All in plain words. | This is where she grew as a founder: where her product thinking and user research skills took shape. Even small founder chapters deserve to be told well, so the impact stays clear without big words. | My own call |
| The Teddlo entry puts a little more weight on her role: she was Co-Founder and CEO, so each line starts with what she did, and "CEO" is in bold. Every fact and number comes from her LinkedIn; nothing new is added. | She led this company, so the story should show her leading it. | My own call |
| The Teddlo story says "I led my team", "We secured 10 pilot agreements" and "We won €300,000 in credits", not "the team" or "I won". | I'm keeping the emphasis on Eva's leadership skills, and writing it in her own voice: she led her team, and they won it together. | My own call |
| In the first line of the Teddlo story, "Teddlo" is only in italics. In the Furthr Foundry line, "Teddlo" is bold, italic and underlined. Hover over that one (or tap it on a phone) and a photo from the Furthr Foundry 2024 pre-seed accelerator pops up, tilted a little, with "Foundry - Pre seed accelerator" handwritten on it in white. | _[Why: to fill in]_ | My own call |
| The IBM entry opens by looking back: what the startup years taught her (moving fast under pressure, working with people, talking to users first) and what she found she loves (product thinking and placing a product in the market). Then it shows her MQ work in plain words, and her move into go-to-market for IBM Safer Payments. | It shows how she grew: from a startup mindset, to product thinking, to go-to-market, which is her strength. Every fact comes from her LinkedIn. | My own call |
| The Microsoft logo is redrawn as a small vector image in its official colours. The Amdocs, Founders, Teddlo and IBM logos are cut out of LinkedIn screenshots, with every white pixel or corner made see-through. | So every logo looks clean on the page with no white box around them. | My own call |
| Projects opens with one line: these are things Eva builds in her own time, to feed her curiosity, and they are separate from her work at IBM. | So nobody mistakes her own projects for IBM work. | My own call |
| Each project gets a professional product screenshot, like the ones I make for my own projects: RevenueOS with its first fix approved (the gap drops from €1.4M to €0.9M), and Agentic Marketing Studio with a job open for a person to approve or send back. Each sits on its own soft colour (blue, green) and peeks in from the bottom-right; on hover it slides a little into view. | I want my client's projects to look good, the way a real product launch page would show them. On her previous website, which she designed herself, the projects were plain text and a bare box with numbers. It didn't really look good. People want something to see with their eyes: how the product looks, or how it might look. The product screenshots give visitors a visual treat and help them understand the products Eva is working on. <details><summary><b>Click to compare before and after</b></summary><br><b>Before: her previous website</b><br><img src="readme-assets/projects-before.webp" alt="Her previous website: RevenueOS as text with a plain grey box of numbers, and Agentic Marketing Studio as a list of tags" width="560"><br><b>After: the new Projects section</b><br><img src="readme-assets/projects-after.webp" alt="The new Projects section: RevenueOS and Agentic Marketing Studio as product screenshots on soft blue and green cards" width="560"></details> | My own call |
| Under each screenshot: a small label (Prototype, made-up data / Experimental concept), the name, what it does in one line, and one simple line on how it is designed. | A visitor understands each project in a few seconds, and the labels stay honest about what is real. | My own call |
| Tried, then removed: a progressive blur along the bottom edge of the screen, hiding about one and a half lines of text. | Why I added it: if the bottom is blurred, visitors feel a small mystery. "Why is it blurred? I want to see that part." That curiosity makes them more excited to scroll down and see the portfolio. Why I removed it: in practice it hurt my eyes, so I dropped the idea. | My own call |
| Fonts load from the site itself, not Google. | So visitors' browsers don't send their IP address to Google (GDPR). | My own call |
| The email address is not written in the page code. JavaScript puts it together in the browser. | Spam bots read raw page code to collect emails. | My own call |
| Photos are shrunk and have their hidden data (like GPS location) removed before upload. | To protect Eva's photos from being taken at full size, and to keep where they were taken private. | My own call |
| Asked AI crawlers to stay out and kept photos out of Google Images. | To protect Eva's photos and writing from scraping. | My own call |

## 5. What I built from scratch

- **Skill tag icons.** The reference has icons for its own skills, and none fit Eva's. So I directed the AI to invent three animated icons in the same blocky style: rising bars with a launch arrow for Go-to-market, a shape that keeps changing for Prototyping, and a magnifier moving over a crowd of dots for User Research. I approved them before they went in.
- **Menu icons and the More menu.** The reference had no icons for Home, About, Experience, Projects, Tech stack, Contact, Blog or More. I came up with the idea for each one: a hut, a pencil, a hammer, three bricks stacked like the bottom of a wall, a flower, a ringing phone and a triangle that turns. Blog got an open book. I orchestrated Claude Code (Opus 5.5) to build them. I gave it the style the icons had to follow, how the dropdown should behave, and the order inside More: Tech stack, then Contact, then Blog. It drew them as solid shapes that fill the icon box, the same way the reference's icons are drawn, so they sit next to the borrowed layout without looking bolted on. The phone shape comes from the Phosphor icon set.
- **Company logos.** I cut the Amdocs, Founders, Teddlo and IBM logos out of LinkedIn screenshots with a small Python script, rounding corners or making white pixels see-through so no white edge is left. I redrew the Microsoft logo as a vector in its official colours.
- **Hand-drawn squares and lines.** The square around each logo and the wobbly line between jobs are drawn by hand in SVG and animate on scroll, like a pen drawing them.
- **Teddlo photo peek.** Hovering over "Teddlo" (or tapping it on a phone) shows the Furthr Foundry 2024 photo with a handwritten label. It stays on screen on any size, and never makes the page wider on phones.
- **About Me, Experience, Projects and Tech stack sections.** I added each as its own screen, on the same white page, in the same column and headline font, so they read as part of the same page. Visitors need to know who Eva is before her jobs make sense, so About Me comes first and Experience follows. _[Why Projects comes after Experience: to fill in]_ Experience has five entries so far: Amdocs, Grabspace, Founders Talent Accelerator, Teddlo and IBM. Projects has two of her own-time projects: RevenueOS and Agentic Marketing Studio. Tech stack has only its title so far.
- **Privacy page.** Written in plain words: no cookies, what the host logs, and Eva's GDPR rights in Ireland.
- **Blog page.** A separate page, styled like the Privacy page, with a link back home. The homepage doesn't scroll on into it. Only the title is in so far.
- **Contact page.** A separate page, like Blog. Its heading is a cut-out note: each letter of "CoNtAcT" sits on its own scrap of coloured paper, in its own chunky typeface, at its own tilt, over a strip of make-believe newsprint. It sits in the middle of the screen, about the size of the homepage headline, because the first version was too big for the site. Click a letter and it hops and lands at a new tilt; hover and it grows a little with a bounce. The look is inspired by the clickable letters in Superkalam's footer, but their letters are pictures, so I rebuilt the look from free fonts and drew the newsprint myself. Under the heading are ways to reach Eva, each a small tilted square in the site's colours with its label underneath: LinkedIn (blue) and Email (yellow), plus her email address written out. Clicking the Email square copies the address and a small "Email copied" bubble pops up out of it, so visitors can paste it straight into their own email app. The email address is put together in the browser so bots can't read it from the page code. Instagram and Cal.com are still to come.
- **Photo tool.** A small script that shrinks a photo and strips its hidden data before it goes on the site.

- **Project screenshots.** I designed both product screens as still mockups with two Claude Code subagents, following the Stageshow skill: real words only where the story is, gray placeholder bars everywhere else, one accent colour each. The numbers, fixes, owners and capability names come from her current site; the job statuses and the Approve and Send back buttons are product wording added to make the screen read as real.

## 6. Structure & order

1. **Hero:** who Eva is, in one sentence, with her photo. The first screen should carry the vibe of the person. If she's cheerful, it should feel cheerful. If she's a deep thinker, it should feel deep. For Eva, a visitor should feel right away: she is a go-to-market PM, she builds prototypes, and she does user research.
2. **About Me:** who she is, what she does and why she does it. This comes before her jobs on purpose. It follows her from Chennai to Cork to Dublin, and ends with where she is now, at IBM, and what she is reading.
3. **Experience:** once visitors know her reasons and goals, her jobs are easier to match up. They can see she took this role or joined that startup because of the ambition they just read about. It runs in the order of her journey: Amdocs, Grabspace, Founders Talent Accelerator, Teddlo, then IBM.
4. **Projects:** _[why it comes fourth: to fill in]_ Her own-time projects, separate from IBM: RevenueOS and Agentic Marketing Studio.
5. **Tech stack:** the title is in; the content is still to come.
6. **Contact:** its own page (contact.html), like Blog. The More menu links to it. The cut-out heading, then LinkedIn and Email links.
7. **Blog:** its own page (blog.html), like the Privacy page, not a section at the end of the homepage. The More menu links to it. The title is in; the posts are still to come.
8. **Privacy:** a link at the very bottom.

## 7. Built with

Plain HTML, CSS and JavaScript with no framework, hosted on Vercel. Every push to `main` goes live in about a minute.

## 8. Credits

- Layout and interaction reference: [Kush Bothra's portfolio](https://www.kushbothra.com)
- Icons: [Phosphor Icons](https://phosphoricons.com) (MIT) for the map pin and the Contact phone
- Fonts (SIL Open Font License): Roboto Serif, Inter, DM Mono, Just Me Again Down Here
- Contact heading fonts (SIL Open Font License, from Google Fonts): Fraunces, Ultra, Abril Fatface, Archivo Black, DM Serif Display
- Contact heading look inspired by: [Superkalam's footer](https://superkalam.com) (no images or code copied)
- Company logos (Amdocs, Microsoft, Founders, Teddlo, IBM) belong to their owners and are shown only to name where Eva worked.
- Teddlo photo: from the Furthr Foundry 2024 pre-seed accelerator, shared on Eva's LinkedIn.
