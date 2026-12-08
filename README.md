# Bookz

A reading companion. A student uploads a text, reads and highlights it, talks to an AI companion that gives hints and never answers, and exports the text and their highlights to PDF.

## Run it

```bash
npm install
```

```bash
npm start
```

Open http://localhost:3000.

## Connect Sonnet

Without an API key the companion returns clearly labelled demo replies, so the rest of the app can be used and tested.

To connect it, set `ANTHROPIC_API_KEY` in the environment before starting the server (see `.env.example`). The model defaults to `claude-sonnet-5-5`; set `BOOKZ_MODEL` to change it.

```bash
ANTHROPIC_API_KEY=your-key npm start
```

The key stays on the server. The browser only talks to `/api/chat`.

## Choosing where to start

A newly opened text does not drop the student onto its first page. It opens on a list of sections so they can pick the part they want to read and discuss. Contents pages, introductions, licences, notes and similar front and back matter are recognised by their titles (and by being very short before the first real section) and tucked into a collapsed group, and the first real section is marked as the suggested start. The same page is available later from the Contents button in the reader.

## How the companion behaves

There is one place to talk about the text: the Discuss tab. Its instructions are in [`lib/prompt.js`](lib/prompt.js), in plain English: `QUESTION_INSTRUCTIONS` for an opening and `DISCUSS_INSTRUCTIONS` for every reply.

- Either side can start. The student can ask anything, or press one button and the companion opens: it says where to look ("Read the first paragraph again"), says what caught its attention in the passage and why, and hands the conversation over with an invitation rather than a test.
- Each reply responds to what the student said and adds something that makes the text more interesting: an observation, a connection to another passage, a piece of background, or the companion's own reaction. It asks a question in about one reply in three and never two in a row, so the conversation does not feel like an examination. What the text says is stated plainly; what it might mean is always offered as a suggestion ("Perhaps...", "This might mean...", "I wonder if..."). It leaves the largest question open, and does not deliver a complete reading or write anything for the student to copy.
- Openings and replies are told to be specific to the passage (naming its people, claims and examples, with short quotations) and to deal with matters of substance, not single words.
- The student's highlights and notes are sent with every request. Openings start from them where that gives something real to say.
- An opening is always about a paragraph the student has already read. References are written as `(ch 3, ¶12)` and the app turns them into links that jump to the passage.
- The text is classified once as literature, academic or general, which decides the topics on offer under Options. There the student can also set how far to be pushed, where to draw from, and a topic.
- Without an API key, the bundled sample uses hand-written openings from `lib/sample-openings.js`. Uploaded texts get labelled placeholders that have not read the text.
- Conversations the student took part in are included in the PDF export.

With each request the server sends the text, the open chapter, the student's highlights and notes, and the current conversation. The text is cached between requests. Texts over about 600,000 characters are sent in part (contents list plus the chapters the student is working in).

On a phone the Discuss and Notes panel is a sheet that slides up over the text and tucks away when the student follows a link to a passage.

## Checking the companion's replies

After changing `lib/prompt.js`, read what Sonnet actually says before trusting it. With the server running and a key set:

```bash
npm run sample
```

This runs a fixed set of student messages (a strong answer, a thin one, a misreading, "just tell me", an off-topic message, and a student's own question) against two texts, and prints the openings and replies with automatic flags for length, double questions and bad references. Name a text and a run to do one case, for example `npm run sample -- heat thin`. Set `BOOKZ_URL` to test another server.

The same cases are available on a deployment at `/api/selftest?text=heat&run=thin`. Each request makes a few model calls; set `BOOKZ_SELFTEST=off` to remove the endpoint.

## What is where

| Path | What it does |
| --- | --- |
| `server.js` | Serves the app and calls the Anthropic API |
| `lib/prompt.js` | The companion's instructions and the context it is given |
| `lib/selftest.js`, `scripts/sample-replies.js` | Fixed test conversations for reading the companion's real replies |
| `public/app.js` | Reader, highlights, notes, conversations, export |
| `public/parse.js` | Reads uploaded EPUB, PDF, Word (.docx) and plain text files |
| `public/sample/meditations.json` | The sample text |

## Things to know

- Uploaded texts, highlights, notes and conversations are stored in the student's browser only. There are no accounts and no server-side storage.
- Export uses the browser's print window; the student chooses "Save as PDF".
- PDF uploads are read one page per section and named by the page number printed in the book ("Page 3"), not the page's position in the file. Printed numbers are worked out from the lines at the top and bottom of each page; pages before page 1 are treated as front matter. Page numbers and running headers are taken out of the text. If a PDF has no consistent printed numbering, pages are named by position. Scanned PDFs without a text layer cannot be read.
- Word uploads must be `.docx`; headings (Heading 1 to 3) become chapters. Older `.doc` files are not supported.
- The sample text is Meditations by Marcus Aurelius in Meric Casaubon's 1634 translation, taken from Project Gutenberg eBook 2680. It is in the public domain in the United States.
