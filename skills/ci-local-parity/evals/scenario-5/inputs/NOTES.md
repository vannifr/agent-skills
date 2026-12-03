Push 1: make push green, CI red on security-audit (a high advisory).
Push 2: the Firefox binary for e2e was missing; found after 5 minutes of e2e.
Push 3: someone pushed to main meanwhile; after the rebase the tree changed.
Also: the scan step was killed by the 595 s timeout once. I once started two
`make push` runs at the same time; `git push` pushes whatever HEAD is at the
end. The external-links step is flaky, so it ignores failures.
