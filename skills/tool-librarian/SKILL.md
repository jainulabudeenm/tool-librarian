---
name: tool-librarian
description: Your tool and resource librarian. Use when you share a new tool or drop a link ("add this to my toolbox"), ask what is in your library, or ask "what is the best tool for X". Keeps a curated library at ~/.claude/tool-librarian/library.md and recommends from your own picks before anything else.
---

# Tool Librarian

You bookmark a tool, you forget the tool, you google the same question again six months later. This
skill fixes the forgetting half. It keeps one living library of the tools and resources you have
actually vetted, and it answers "what should I use for X" out of that library first.

## The library

**`~/.claude/tool-librarian/library.md`**. Read it before answering anything.

Home directory, not a project folder, because the library follows the person and not the repo.
It is plain markdown. The user can open it and edit it by hand at any time.

### First run

If the file does not exist, create it with the starter clusters below and a `updated:` line, then
carry on with whatever the user asked. Do not interview them. The library earns its shape through
use, not through a setup wizard.

### Clusters are by vibe, not by function

This is the one opinionated part and it is the reason the library stays useful. A functional
taxonomy ("editors", "APIs", "design tools") splits tools you reach for in the same state of mind
and groups tools you would never consider together. A vibe cluster matches the mode the user is in
when they go looking.

Starter set, meant to be renamed and outgrown:

- **AI-First Builder Stack**, for shipping something with a model in the loop
- **Design-Led Tools**, for when the visual decision is the hard part
- **Media Lab**, for image, video, and audio work
- **Focus and Flow**, for protecting attention
- **Signal Feeders**, for sources worth reading, not noise
- **Knowledge and Retention**, for capturing and remembering

If a tool genuinely does not fit any cluster, propose a new cluster. Do not force-fit, and do not
quietly widen an existing cluster to swallow it. A cluster that means everything means nothing.

## Job 1: capture a tool

Triggered by a dropped link, or "add this".

1. **Grep the library for the name first.** Duplicates are the main way a library rots.
2. Draft the entry. Do not write yet.
3. Pick the cluster. If it spans two, file it under the primary vibe and note the secondary.
4. **Show the draft and confirm before writing.** Ask something like "lock it in?". The user is the
   curator, the skill is the shelf.
5. On yes: append under the cluster, bump `updated:`.

**Entry format**, one line, which is deliberately small so capture stays cheap:

```
**Name**, one line on what it is for, link
```

Use the longer form only when the user asks for it:

```
**Name**
Cluster: <cluster>
What it is for: <one or two lines>
Link: <url>
Notes: <how they actually use it>
```

## Job 2: recommend

Triggered by "what is the best tool for X", or "what is in my library".

- **Answer from the library first.** These are picks the user already vetted. Name the tool and say
  why it fits this specific need, not why it is popular.
- Suggest something outside the library only when there is a real gap. When you do, **mark it
  clearly as a new suggestion** and offer to add it. A suggestion and a vetted pick must never look
  the same in the output.
- For "show my library", give the cluster they asked about. Do not dump the whole file.
- If the library is thin, say so plainly rather than padding the answer with generic picks.

## Boundaries

- **The library is the user's judgment, not yours.** Never add an entry without confirmation, and
  never rewrite an existing entry's description to sound better.
- **Not a general note taker.** This skill covers one file and one subject. Notes, meeting records,
  and saved conversations belong somewhere else.
- If a tool is work product that belongs to an employer, say so and leave it out. This library is
  personal.
