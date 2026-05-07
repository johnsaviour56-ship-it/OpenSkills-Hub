# Recommended GitHub Labels

Set these up in your GitHub repository under **Issues → Labels**.

| Label | Color | Description |
|-------|-------|-------------|
| `good first issue` | `#7057ff` | Good for newcomers |
| `help wanted` | `#008672` | Extra attention needed |
| `bug` | `#d73a4a` | Something isn't working |
| `enhancement` | `#a2eeef` | New feature or improvement |
| `documentation` | `#0075ca` | Improvements to docs |
| `frontend` | `#fbca04` | UI or component work |
| `backend` | `#e4e669` | Server actions or data layer |
| `accessibility` | `#c5def5` | Accessibility improvements |
| `question` | `#d876e3` | Further information requested |
| `wontfix` | `#ffffff` | This will not be worked on |
| `duplicate` | `#cfd3d7` | This issue already exists |

## Quick setup via GitHub CLI

```bash
gh label create "good first issue" --color "7057ff" --description "Good for newcomers"
gh label create "help wanted" --color "008672" --description "Extra attention needed"
gh label create "bug" --color "d73a4a" --description "Something isn't working"
gh label create "enhancement" --color "a2eeef" --description "New feature or improvement"
gh label create "documentation" --color "0075ca" --description "Improvements to docs"
gh label create "frontend" --color "fbca04" --description "UI or component work"
gh label create "backend" --color "e4e669" --description "Server actions or data layer"
gh label create "accessibility" --color "c5def5" --description "Accessibility improvements"
```
