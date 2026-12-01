# Git & GitHub: Version Control & Collaboration (Module 3)

**Git** is a distributed Version Control System (VCS) that tracks changes in files over time, allowing you to save snapshots, revert mistakes, and work on parallel features safely.  
**GitHub** is a cloud-based hosting platform for Git repositories that adds collaboration tools like Pull Requests (PRs), Issues, Code Reviews, and CI/CD workflows.

> [!IMPORTANT]
> **Git vs. GitHub:**  
> **Git** runs locally on your machine to manage version history. **GitHub** is an online service that hosts your Git repositories so teams can share, review, and collaborate on code.

---

## 📌 Master Git Command Reference Table

| Category | Command | Syntax / Example | What It Does |
|---|---|---|---|
| **Setup** | `git config` | `git config --global user.name "Name"` | Sets your author identity attached to every commit. |
| **Initialize** | `git init` | `git init` | Turns the current folder into a new local Git repository (`.git/`). |
| **Clone** | `git clone` | `git clone <url>` | Downloads a remote repository and its full history to your machine. |
| **Inspect** | `git status` | `git status` | Shows current branch, staged changes, unstaged edits, and untracked files. |
| **Stage** | `git add` | `git add <file>` / `git add .` | Moves changes from Working Directory into the Staging Area. |
| **Commit** | `git commit` | `git commit -m "feat: add login"` | Saves staged snapshot permanently into local Git history. |
| **History** | `git log` | `git log --oneline --graph` | Displays commit history (hashes, authors, messages, branch graph). |
| **Diff** | `git diff` | `git diff` / `git diff --staged` | Shows line-by-line changes before staging or before committing. |
| **Branch** | `git branch` | `git branch` / `git branch <name>` | Lists branches or creates a new branch. |
| **Switch** | `git switch` | `git switch <name>` / `git switch -c <name>` | Switches to a branch (`-c` creates and switches in one step). |
| **Merge** | `git merge` | `git merge <branch>` | Combines another branch's commits into your current branch. |
| **Remote** | `git remote` | `git remote add origin <url>` | Links your local repository to a remote GitHub URL. |
| **Push** | `git push` | `git push -u origin main` | Uploads local commits to the remote repository. |
| **Pull** | `git pull` | `git pull origin main` | Fetches and merges latest changes from remote into current branch. |
| **Fetch** | `git fetch` | `git fetch origin` | Downloads remote updates without modifying your local working branch. |
| **Undo (File)** | `git restore` | `git restore <file>` | Discards unstaged local edits in a file (or unstages with `--staged`). |
| **Undo (Commit)** | `git revert` | `git revert <commit-hash>` | Safely creates a new commit that reverses a previous commit (safe for shared branches). |
| **Reset** | `git reset` | `git reset --soft HEAD~1` | Moves branch pointer backward (`--soft`, `--mixed`, `--hard`). |
| **Stash** | `git stash` | `git stash` / `git stash pop` | Temporarily shelves uncommitted changes so you can switch branches cleanly. |

---

## 1. The Three States & Architecture of Git

Every tracked file in Git moves through three main areas on your computer, plus an optional fourth area on GitHub:

```text
+-------------------+     git add      +----------------+    git commit    +------------------+    git push    +-----------------+
| Working Directory | ---------------> |  Staging Area  | ---------------> | Local Repository | -------------> |  Remote (GitHub)|
|  (Your edited     |                  |  (Index /      |                  |  (.git folder /  |                |  (origin/main)  |
|   project files)  | <--------------- |   Snapshot)    | <--------------- |   Commit History)| <------------- |                 |
+-------------------+   git restore    +----------------+    git reset     +------------------+    git pull    +-----------------+
                        --staged                             --soft
```

1. **Working Directory:** The actual project folder on your disk where you edit files.
2. **Staging Area (Index):** A preparation zone where you choose *exactly* which changes go into the next commit.
3. **Local Repository (`.git/`):** The hidden database storing every committed snapshot, branch pointer, and commit hash.
4. **Remote Repository (GitHub):** The shared copy hosted online (commonly named `origin`).

---

## 2. Initial Setup & Configuration

Before making your first commit, configure your name and email so Git knows who authored each commit:

```bash
# Set global username and email (must match your GitHub email for contribution graphs)
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

# Set default branch name to main
git config --global init.defaultBranch main

# Verify all settings
git config --list
```

---

## 3. Core Daily Workflow

### 1. Starting a Repository
```bash
# Option A: Start fresh in an existing local folder
git init

# Option B: Copy an existing GitHub repository
git clone https://github.com/username/repo-name.git
```

### 2. The Edit → Stage → Commit Cycle
```bash
# 1. Check what has changed
git status

# 2. Inspect exact line changes
git diff

# 3. Stage specific file(s) or all changes
git add app.js
git add .

# 4. Commit staged snapshot with a clear message
git commit -m "feat: implement binary search helper"

# 5. View commit history
git log --oneline -n 5
```

### Writing Good Commit Messages (Conventional Commits)
Use short, imperative titles with a clear prefix:
- `feat:` A new feature (`feat: add user login validation`)
- `fix:` A bug fix (`fix: handle empty array in binarySearch`)
- `docs:` Documentation/notes updates (`docs: add git and github notes`)
- `refactor:` Code restructuring without changing behavior
- `chore:` Maintenance, config, or `.gitignore` updates

---

## 4. Branching & Merging

A **branch** is an independent, lightweight movable pointer to a commit. Branches let you build features or fix bugs without breaking `main`.

```text
          C3 --- C4  (feature/login)
         /
C1 --- C2 --- C5     (main)
```

### Branching Commands
```bash
# List all local branches (* marks current branch)
git branch

# Create and switch to a new branch
git switch -c feature/navbar
# (Older equivalent: git checkout -b feature/navbar)

# Switch back to main
git switch main

# Delete a branch after it has been merged
git branch -d feature/navbar
```

### Merging Branches
To bring changes from `feature/navbar` into `main`:
```bash
git switch main
git merge feature/navbar
```

#### Types of Merges:
1. **Fast-Forward Merge:** When `main` has no new commits since the branch was created, Git simply moves the `main` pointer forward.
2. **Three-Way Merge:** When both `main` and the feature branch have new commits, Git creates a new **merge commit** combining both histories.

### Resolving Merge Conflicts
A **merge conflict** happens when two branches edit the **same lines** of the same file. Git pauses the merge and inserts conflict markers:

```text
<<<<<<< HEAD
const port = 3000;
=======
const port = 8080;
>>>>>>> feature/config
```

**How to fix a conflict:**
1. Open the conflicted file and choose the code you want to keep (remove `<<<<<<<`, `=======`, and `>>>>>>>` markers).
2. Stage the resolved file: `git add <file>`
3. Complete the merge: `git commit`

---

## 5. Undoing Changes & Fixing Mistakes

| Scenario | Command | Safe for Pushed Commits? |
|---|---|:---:|
| Discard unstaged edits in a file | `git restore <file>` | Yes (local only) |
| Unstage a file (keep edits in working dir) | `git restore --staged <file>` | Yes (local only) |
| Edit the last commit message or add a forgotten file | `git commit --amend` | **No** (rewrites hash) |
| Undo a commit by creating a new opposite commit | `git revert <hash>` | **Yes** (best for shared branches) |
| Move branch pointer back & keep changes staged | `git reset --soft HEAD~1` | **No** |
| Move branch pointer back & unstage changes | `git reset --mixed HEAD~1` | **No** |
| Move branch pointer back & **delete** local changes | `git reset --hard HEAD~1` | **No** (destructive!) |

### Temporary Shelving with `git stash`
If you need to switch branches urgently but have unfinished, uncommitted work:
```bash
git stash            # Save uncommitted changes and clean working directory
git switch main      # Switch safely
git switch feature   # Return to your branch
git stash pop        # Re-apply stashed changes and remove from stash list
```

---

## 6. Working with GitHub (Remotes & Collaboration)

### Connecting Local Repo to GitHub
```bash
# Link local repo to GitHub remote named "origin"
git remote add origin https://github.com/username/repo.git

# Verify linked remotes
git remote -v

# First push (sets upstream tracking so future pushes only need `git push`)
git push -u origin main
```

### Syncing with Remote
- `git fetch origin`: Downloads remote commits/branches so you can inspect them, without touching your local files.
- `git pull origin main`: Runs `git fetch` + `git merge` to immediately update your current local branch.

---

### Standard GitHub Collaboration Workflow (Fork & Pull Request)
1. **Fork** (for external/open-source repos) or **Clone** the repository.
2. Create a feature branch: `git switch -c feat/my-feature`.
3. Make commits locally and push the branch to GitHub: `git push -u origin feat/my-feature`.
4. Open a **Pull Request (PR)** on GitHub targeting `main`.
5. Teammates review the diff, leave comments, and approve.
6. **Merge** the PR on GitHub, then pull the updated `main` locally (`git switch main && git pull`).

---

## 7. Essential Repository Files

### `.gitignore`
Lists files and folders Git should **never** track (dependencies, secrets, OS files, build outputs):
```text
# Dependencies
node_modules/

# Environment secrets
.env
.env.local

# Build & logs
dist/
*.log

# OS / Editor files
.DS_Store
.vscode/
```

> [!WARNING]
> **Already-Tracked Files:** Adding a file to `.gitignore` does **not** untrack it if it was already committed earlier. Untrack it from Git's index while keeping it on disk using:
> `git rm --cached <file>`

---

## 8. Common Pitfalls & Interview Rules of Thumb

1. **Never push secrets (`.env`, API keys):** Once committed and pushed, secrets remain in Git history even if deleted in a later commit.
2. **Never force-push (`git push --force`) to `main`:** Rewriting shared history breaks teammates' local branches. Prefer `git revert` on shared branches.
3. **`git pull` vs `git fetch`:** Use `git fetch` when you want to see what changed on GitHub before merging; use `git pull` to fetch and merge right away.
4. **`merge` vs `rebase`:**
   - `git merge` preserves true chronological history with a merge commit (safe and explicit).
   - `git rebase` replays your branch commits on top of another branch for a clean linear history (only use on local/unshared branches).
