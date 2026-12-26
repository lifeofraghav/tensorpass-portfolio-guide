# A portfolio you can ask

Five of my projects on one page, with an [AI Connect](https://github.com/tensorpass/aiconnect) chat beside them. Ask about the work and the page moves to the screen the answer is about.

Live: https://ask-raghav-dua.vercel.app

![The page: the chat on the left, Krutrim screens on the right](docs/desktop.png)

## Why it works this way

A chat about design work has one problem: it describes pictures in words. Here the visitor's model gets a tool that shows them.

- `list_work`, `read_project` and `read_background` read the case studies.
- `show_screens` scrolls the page to one to three screens and marks them.

On a phone the chat covers the page, so the screens are listed under the question box. Tap one, or close the chat, and the page is already there.

The page reads in full with no AI account. The chat is an addition to it.

## What the model is told

- It states only what the tools return. Case studies with no user or conversion numbers say so, so the model has no gap to fill.
- It credits the team. The Ola Food illustrations and motion are by Febin Raj and Deepak Sharma, and the tool result says that.
- Questions about pay or availability go to my email.

## Run it

You need [Bun](https://bun.sh).

```bash
bun run dev
```

The page is at http://localhost:4530. It is static, with no server and no provider key: the tools run in the page through the element's `tools` property.

To turn on the free answers and the TensorPass sign in, build with a site key. The build also writes `.well-known/tensorpass-site.txt`.

```bash
TENSORPASS_SITE_KEY=tpk_... bun run build
```

http://localhost:4530/?testwallet loads a scripted stand in for AI Wallet. It checks the tools, the scrolling and the list of screens. It is not a model and says nothing about the quality of the answers.

## AI models

Claude Opus 5.6: wrote the code and this README. The design work, the case studies and the numbers are mine.
