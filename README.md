# x-read

`x-read` (pronounced “ex-red,” as in “I read X,” past tense) is my personal
collection of AI-generated reading guides, annotations, and fact-checks for
technical articles. The repository stores links and short
placement anchors instead of copies of the articles. The Chrome extension opens
each article on its publisher's website and places the corresponding notes into
the reading flow.

The notes add background, explain concepts, and examine claims and evidence.
They may contain errors and should not be treated as verified conclusions or as
statements by the original authors.

Collecting or annotating an article does not imply that its author endorses this collection or the AI-generated commentary.

## Source material and copyright

Original articles, illustrations, code, tables, and other third-party material
remain on their publishers' websites and remain subject to their respective
copyrights and licenses. Source titles, attribution, links, and short text
anchors identify where a note belongs. They do not grant permission to reproduce
or redistribute the underlying works.

The repository also includes a small utility for turning public WeChat articles into readable local files, which makes Chinese-language sources easier to add to the journal.

## Repository layout

- [`reading-journal/`](reading-journal/) contains notes-only journal entries.
- [`scripts/`](scripts/) contains supporting tools, including the public WeChat article fetcher.

## Using the journal

Entries are stored under `reading-journal/entries/YYYY/`. Paste an article URL
into a chat opened in this repository to have Codex read, verify, annotate, and
save it automatically. The site derives its list and topic index from entry
metadata. [`AGENTS.md`](AGENTS.md) defines this default and points to the local
skill even when it is absent from the advertised skill list.

You can also invoke the technical reading journal skill explicitly:

> Use $technical-reading-journal to digest this technical article and add it to my reading journal: [URL]

See [`reading-journal/README.md`](reading-journal/README.md) for the journal format and [`scripts/README.md`](scripts/README.md) for WeChat-fetcher usage.

## Browser reader

[`site/`](site/) is a public notes index with search, topic filters, sorting,
and light and dark themes. The server fetches notes from public GitHub and shares
a five-minute cache across visitors. **Read with notes** opens the original
publisher page for inline annotation in desktop Chrome or Safari on iPhone and iPad.
[Install x-read Notes for desktop Chrome](https://chromewebstore.google.com/detail/cpdnlcmlfjdaehaaoddpgmhfgpnpbken) or follow the
[Safari setup guide](https://read.danjia.me/safari.html). See the
[reader docs](site/README.md) for local setup, deployment, and verification.
