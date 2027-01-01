# Plugins for Cadence

Four plugins for [Cadence](https://cadencevoice.ai), the Mac app for running coding agents. They need Cadence 0.22 or newer.

| Plugin | What it does | How to open it |
| --- | --- | --- |
| **Agent board** | Your agents in four columns: needs you, working, done and idle. Click one to go to its terminal. | Sidebar, or "Open the agent board" in the command palette |
| **Waiting on you** | Every agent that is waiting for an answer, what it asks, and buttons to answer it. How long it has waited shows on its row in the sidebar. | Sidebar, or "Show agents waiting on me" in the command palette |
| **Pull requests** | ⌘-click a GitHub pull request link in a terminal and it opens beside that terminal, with its checks and description. Needs the [GitHub CLI](https://cli.github.com), signed in. | ⌘-click a link |
| **Trillion Club** | Posts how many tokens your agents have used to the leaderboard at [trillion-club.vercel.app](https://trillion-club.vercel.app). You see the number before it is sent. Mac only. | "Post my tokens to the Trillion Club" in the command palette |

## Install

In Cadence, press ⇧⌘P, choose **Plugins…**, open **Find more** and pick this repository. Cadence shows what each plugin can do before you install it.

Or from a terminal:

```sh
cadence term plugin install MaxPrehoda/cadence-plugins/board
cadence term plugin install MaxPrehoda/cadence-plugins/waiting
cadence term plugin install MaxPrehoda/cadence-plugins/pull-requests
cadence term plugin install MaxPrehoda/cadence-plugins/trillion-club
```

## Set up Cadence with an agent

The `cadence-setup` skill lets Claude Code, Codex or another agent set Cadence up with you: it asks what you want, one question at a time, and does each part.

```sh
npx skills add MaxPrehoda/cadence-plugins --skill cadence-setup
```

Then tell your agent "set up Cadence".

## Make your own

A plugin is a folder with a `plugin.json` and a web page. The quickest way is to ask an agent: press ⇧⌘P in Cadence and choose **Change how Cadence looks or works…**, then say what you want.

To write one by hand:

```sh
cadence term plugin guide       # everything a plugin can do
cadence term plugin new mine    # a working one to start from
```

To share yours, put it in a public GitHub repository and give the repository the topic `cadence-plugin`. It then shows up under **Find more** for everyone.
