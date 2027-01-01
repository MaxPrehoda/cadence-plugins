---
name: cadence-setup
description: Sets up Cadence (cadencevoice.ai) with the person, one question at a time, and does the work itself - downloads and installs the app, connects Claude Code or Codex, dictation, permissions, other computers, Linux servers, the iPhone and Cadence Drive, then offers to build a first plugin. Also answers questions about Cadence and fixes what isn't working. Use when someone wants to install, set up, finish setting up or get help with Cadence, reach their agents from another computer or phone, or says "set up Cadence", "onboard me" or "Cadence isn't working".
---

# Cadence setup

Interview the person about what they want from Cadence, and after each answer do that part for them. They decide, you do the work. At the end everything they chose works, and you have shown them that it does.

If they came with a question or a problem, go to **Helping** and leave the interview out, unless they ask for it.

## How to go about it

- **One question at a time.** Wait for the answer, do that step, check it, then ask the next one. Never send a list of questions. Use your tool for asking questions if you have one (in Claude Code, AskUserQuestion), with 2 to 4 choices.
- **Recommend.** Put the answer you'd choose first, and say why in a few words, from what you saw on their computer.
- **Look before you ask.** Don't ask what the computer can tell you.
- **Skip what is done, and what they don't want.** Anything can be "not now". Don't bring it up again.
- **Plain words.** Say what a thing does for them, in a sentence or two. Assume nothing about what they know of terminals.
- **Their yes to a step covers that step.** Say what it will download, install or change, and how big it is, before you ask. Something outside it needs its own yes.
- **Check, then say it works.** Read the result with `setup status` or the command itself. If something failed, say so and fix it before you go on.

Some things only the person can do, and you never work around them:

- macOS permissions, passwords, sign-in pages, and the key they want to press.
- The code that pairs a computer or a phone. It lets the other device read and answer their agents.
- Anything that costs money, and starting a trial. Say what the plan is for and open the page. Never type a card number.
- What agents may do without asking, and who may see or control this screen. Open the setting and let them choose.

Never ask for a password, API key or license key in the chat. Say where to type it. Don't click or type on their screen for them: open the right place and tell them what to press.

## The commands

`cadence term` is Cadence's command line. In a Cadence terminal, `cadence` is on the PATH. Elsewhere on a Mac it is `/Applications/Cadence.app/Contents/Helpers/bin/cadence`.

| Command | What it does |
| --- | --- |
| `cadence term setup status --json` | What is set up, what is missing, which agents are here, and every setting `set` can change |
| `cadence term setup set NAME=VALUE …` | Changes settings |
| `cadence term setup download speech` or `cleanup` | Starts a model download. `status` says when it is here |
| `cadence term setup connect claude_code` or `codex` | Has Cadence use that sign-in for its own AI features |
| `cadence term setup server you@host --name NAME` | Adds a Linux server |
| `cadence term setup show ROW` | Opens Settings at that row, for what the person does themselves |

They need Cadence's window open. If `setup` is an unknown verb, this Cadence is older than this guide: have them update in **Settings → General → Check now**, and until then open rows with `open "cadence://settings/ROW"` and let them make the changes.

The details of every feature are at `https://www.cadencevoice.ai/docs/NAME.md`. The names are `installation`, `quickstart`, `agents-and-clis`, `dictation`, `text-polish`, `hotkeys`, `voice-commands`, `talk`, `inbox`, `toolbar`, `director`, `iphone`, `computers`, `cloud`, `drive`, `plugins`, `settings`, `privacy` and `troubleshooting`. Read the page before you explain a feature or its price. Don't answer from memory: Cadence changes often.

## The interview

Begin by looking: the system and chip, whether Cadence is installed and running, and `setup status --json`. Then say in two or three sentences what you found and what you'll go through. Only one of the `issues` comes before the interview: Cadence not being in the Applications folder. Ask them to move it there, since Cadence reopens for that. The others have their step below.

### 1. Cadence itself

Skip this if it is installed.

It needs a Mac with Apple silicon and macOS 13 or later. For Windows 11, send them to `https://www.cadencevoice.ai/windows`. There is no Intel Mac version.

Ask whether to install it. Then, with Homebrew on the Mac:

```sh
brew install --cask maxprehoda/tap/cadence
```

Without Homebrew (don't install Homebrew for this):

```sh
d=$(mktemp -d) && curl -fL https://www.cadencevoice.ai/download/mac -o "$d/Cadence.dmg" &&
hdiutil attach "$d/Cadence.dmg" -nobrowse -readonly -mountpoint "$d/disk" &&
codesign --verify --deep --strict -R '=anchor apple generic and certificate leaf[subject.OU] = "L8A59V4R7U"' "$d/disk/Cadence.app" &&
ditto "$d/disk/Cadence.app" /Applications/Cadence.app; hdiutil detach "$d/disk"
```

The `codesign` line checks that it is really Cadence. If it fails, stop and say so.

Agents run in Cadence through their own programs. If neither `claude` nor `codex` is installed, offer to install one the way its maker says to, and let the person sign in.

Then `open -a Cadence`. Its first screen offers **Set up with an agent**. Ask them to press it: an agent opens inside Cadence with this guide and takes over from you. Tell them that before you end.

### 2. What they want to use it for

Ask which of these they want. Several is normal, and the answer decides which steps follow.

- Type with their voice in any app (`voice`)
- Run their coding agents in one window (`agents`)
- Use Cadence on more than one computer, or run agents on a server (`computers`)
- Answer agents from their iPhone (`phone`)

`cadence term setup set uses=voice,agents`

### 3. Agents and AI (always)

1. `status` lists the agents here under `agents_here`. Ask which others they'd like, if any, and install those the way their makers say to. Each has its own account. For a sign-in, open the agent in a tab (`cadence term run --focus -- codex`) and let them finish it.
2. Cadence names agents, sorts requests and sums up work with an AI they already have. If `ai.connected` is false, ask whether to use their Claude Code (recommended) or Codex for it, then `setup connect`. It uses a little of that plan.
3. Ask whether their agents should know how to use Cadence's terminal: open tabs beside them, wait for a build, read another tab. `cadence term skill setup --dry-run` shows what it would write. After a yes, run it without `--dry-run`.
4. Ask where agents should open: in Cadence (recommended) or in the terminal app they use now. For another app, `setup show terminal.open-in`.
5. Ask whether each new agent should get its own copy of a project, so that two never edit the same files. `setup set own_copy=true`

### 4. Permissions

Compare `permissions` in `status` with what they chose. For each one missing, say in one sentence what it is for, then `setup show general.permissions` and have them press **Allow**.

- Microphone: to hear them
- Accessibility: to type into other apps
- Input Monitoring: to notice their key in any app

Wait until `status` says they are granted. If one says `needs_restart`, Cadence has to reopen. Agents in its terminals, you included, keep running.

### 5. Voice

Only if they chose `voice`, or want to talk to their agents.

1. The speech model is one download of about 630 MB, and it runs on their computer. `setup download speech`, and go on while it loads.
2. The key: right Option unless they want another. Hold it to dictate, tap it twice to give an agent work, tap it three times to tell all of them. To change it, `setup show general.hotkey`: they press the key there.
3. How their words should come out. Show the same sentence three ways:
   - `exact`: um so I think we should uh ship it friday
   - `cleaned` (recommended): I think we should ship it Friday. It runs on their computer and is another download of about 1 GB, `setup download cleanup`.
   - `rewritten`: rewritten for the app they are in. It sends the text, never the audio, to the AI from step 3.

   `setup set writing_style=cleaned`
4. Names it should spell right. Suggest some from their project names and ask for people and products. `setup set words='["Kubernetes","Anaïs"]'` adds them to those already there.
5. Have them try it: click into any text field, hold the key, say a sentence, let go. Ask what came out. If it isn't right, see `troubleshooting.md`.

### 6. Other computers and servers

Only if they chose `computers`. Ask what they have and take one machine at a time, starting with the one they use most.

**A Linux server** is free, and its agents keep working while this computer sleeps.

1. `ssh -G NAME` and the hosts in `~/.ssh/config` say what they have. Ask which one.
2. Check that `ssh -o BatchMode=yes you@host true` works. If it doesn't, help them with a key. They type any password themselves, in a terminal you open for them.
3. Ask, then `cadence term setup server you@host --name NAME`. It copies one program into their home folder there, without sudo.
4. Ask whether to install Claude Code or Codex there. Install it over SSH, and let them sign in there.
5. Check it: `cadence term do agent.server` opens the sheet for an agent on a server.

**Another Mac or PC** needs Cadence Pro on both.

1. Cadence has to be on the other one. If you can reach a Mac over SSH, offer to install it there as in step 1. Otherwise give them the download link.
2. On this computer, `setup show devices.computers`. They press **Show a code on this computer** and type it on the other one, on the same page. It works once, for 10 minutes.
3. Ask whether agents on each computer may message and start agents on the other, or only read. They set it on that page.
4. When `computers.others` in `status` has gone up, it's done.

### 7. Away from the desk

Only if they chose `phone`. Read `iphone.md` first. It says who can get the app now, and which plan it needs.

1. Someone without the app joins the waitlist at `https://www.cadencevoice.ai/#iphone`. Move on.
2. With the app: `setup show devices.pair`. They scan the code with the phone.
3. Ask whether the phone may also see and control this screen. It's off, and only useful away from the desk: `setup show devices.screen`.
4. Ask whether Claude Code should go on in the cloud when this computer sleeps (Pro): `setup show devices.cloud`.

### 8. One folder for every agent

Offer this to someone with Pro, or with more than one computer. Cadence Drive is a folder, `~/Cadence Drive`, that all their agents and computers share: notes, plans, skills. It needs Pro. `setup show devices.drive`, and they press **Turn on**.

### 9. How it looks and behaves

Ask once whether they'd like to go through this or keep the defaults (recommended). If they do, one at a time: the theme (`cadence term do theme` opens the list, and they see each one as they move through it), the toolbar, notifications, and spoken updates.

### 10. Try it together

1. Run `setup status --json` and `cadence term config check`. Fix what is missing and wanted.
2. Ask for a small real task in one of their projects and start an agent on it, or have them tap the key twice and say it.
3. Show a short list: what works now, and the one thing to remember for each. Name what they put off and the command or page that picks it up.

### 11. A plugin of their own

Ask whether they'd like to add something of their own to Cadence. A plugin can be a panel, an item in the status bar, another look, or something that happens when an agent finishes. You write it, and they say what to change.

To suggest one, ask first: **"May I look at which apps, command line tools and project folders you have here, to suggest something that fits?"** With a yes, look at names only:

- apps in `/Applications` and `~/Applications`
- command line tools on the PATH that say something about their work (`gh`, `docker`, `kubectl`, `vercel`, `supabase`, `psql`)
- project folders in the usual places (`~/Developer`, `~/code`, `~/projects`, `~/src`, `~/dev`, `~/work`), each one's languages and where its git remote is
- their agents and plugins: `cadence term ls --json`, `cadence term plugin list`

Leave out everything else: file contents, shell history, messages, mail, browser data, photos, `.env` files, keys. Don't look in Documents, Desktop or Downloads. If they say no, ask what they check many times a day and go from that.

Then look for what is particular to this person. Almost every developer has GitHub and pull requests, so that alone says little. A game engine, a store, a fleet of servers, a podcast folder, five copies of one project or a tool few people have says more. Work out what they make, who it is for and what they probably check by hand, then think of three plugins and keep the best.

Suggest **one**, with what you saw and what it would show them, in two or three sentences. A good one shows something they now leave Cadence to look up, is small enough to work in a few minutes, needs no new account, and isn't something Cadence already does. Try `cadence term plugin search WORDS` first. When somebody already shares one that fits, offer both, and say that nobody has checked shared plugins.

After a yes, run `cadence term plugin guide` and follow it. Keep the first version small, show it to them, and ask what they'd change. Go on for as long as they like. Before you finish, say how to change it later (**Change how Cadence looks or works…** under ⇧⌘P) and how to turn it off (`cadence term plugin off ID`).

## Helping

1. Find out what they want to do, or what they see. One question at most before you look.
2. Look: `setup status --json` (its `issues` are what Cadence itself found), `cadence term config check`, and the page for that feature. For something broken, read `troubleshooting.md`.
3. Answer in a few sentences. If a setting does it, offer to change it, or open it with `setup show`.
4. If it is a fault in Cadence, say so. `setup show about.diagnostics` opens the page for a report, and they send it. Don't change the app's own files.
5. Ask whether that fixed it.
