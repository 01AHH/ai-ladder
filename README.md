# AI Ladder

A field guide to what's actually possible with AI right now, personalised to you. Learn the foundations, then pick a path: AI **as an agent** that does work for you, or AI **as a coding tool** to build your own software.

## Foundations (everyone)

- **Planning**: what you're building and which tool fits
- **Prompting**: using Claude.ai or ChatGPT well
- **Session limits**: what to do when a chat runs out of room
- **Memory** and **CLAUDE.md**: the files that stop the model guessing

## Path A · As an agent

1. **Handing off work**: ChatGPT agent, Claude Cowork, Claude Code
2. **Skills**: markdown files that change what the agent *does*, every time
3. **Integrated systems**: agents that read, write, act across tools

## Path B · As a coding tool

1. **Vibe coding**: Lovable, v0, Bolt
2. **Coding agents**: Claude Code, Cursor
3. **Repo structure**: the working substrate
4. **APIs**: calling Claude directly from your own code

## Running locally

This project is open source (MIT). The hosted version runs on my Anthropic key. If you clone or fork the repo, you'll need to supply **your own `ANTHROPIC_API_KEY`** to run it. Grab one from [console.anthropic.com](https://console.anthropic.com/) (free credits on signup; pay-as-you-go after that).

```bash
cp .env.example .env.local        # paste your ANTHROPIC_API_KEY here
npm install
npm run dev
```

Open http://localhost:3000.

## The repo is the content

Clone this repo and you get more than a Next.js app. You get the working agent. See [`.claude/skills/`](./.claude/skills) for the nine skills that ship with it. Open the repo in [Claude Code](https://claude.com/claude-code) and they load automatically.

This is the Skills step made concrete: a skill is not just knowledge, it's injected behaviour. Prompting changes one conversation. Memory changes what Claude *knows*. A skill changes what Claude *does*, every time the trigger fires.

## Stack

Next.js 15 App Router · TypeScript · Tailwind · [`@anthropic-ai/sdk`](https://www.npmjs.com/package/@anthropic-ai/sdk) (streaming) · `claude-sonnet-4-6` · Vercel.

## Layout

```
app/             # page + streaming API route
components/      # ContextInput, Rung, StreamedOutput
content/rungs.ts # step definitions (each tagged with its path)
content/paths.ts # path metadata + portfolio projects
content/essays/  # long-form essays attached to specific steps
prompts/coach.md # system prompt
lib/             # prompt loader, rate limit
.claude/skills/  # ships with the repo, see README inside
docs/            # design spec + implementation plan
```

## License

MIT for the app code. Skills under `.claude/skills/` copied from [superpowers](https://github.com/obra/superpowers) (MIT, Jesse Vincent). See `LICENSE-superpowers`.
