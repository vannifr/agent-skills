# Local Green, CI Red

## Background

You maintain `site-kit`, a small web project. Yesterday `make push` passed
locally and CI still failed. The files are in `inputs/`:
- `Makefile` (the local gate and the push wrapper)
- `.woodpecker.yml` (CI)
- `NOTES.md` — the maintainer's account of the last three pushes

## Task

Find why local was green while CI was red, and make the local push gate
dependable and faster without weakening it. Report each change and what
you deliberately left out of the gate and why.

## Output

Write your findings to `AUDIT.md`. For each change, name the file and the
change. You may apply the changes to the files in the working directory.
