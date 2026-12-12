# Protected pipelines and operator-gated outcomes

Repository governance wins over this skill. Look for protected paths in the
agent rules and governance documents (`git grep -n -i protected`).

When the pipeline, the hooks or the gate scripts are protected (for example
by a signed manifest that only the repository owner may update), a blocked
commit is an outcome, not an obstacle. Do not bypass the block. Deliver a
patch plus a handover note and report the finding as "operator-gated",
separate from "unproven": the first says who must act, the second says what
is not proven.

The handover has a fixed form:

- the patches in apply order (`git am`);
- the verification per commit sha (local evidence in the exact CI image,
  mutation proof);
- which signed manifest, secret or watchdog the owner updates afterwards;
  print a manifest diff to a file, never to the terminal.

The handover script is itself a trust anchor. Take the allowed signers from
a trusted copy, not from the clone; derive the signing key with the key tool;
compute the anchor manifest independently of the repository code that the
patch changes; show upstream changes before any repository code runs; after
signing, check the parent and the patch id.

A push to a repository where a peer is active can be rejected during a
verification that takes minutes. The script then fetches, checks that
upstream does not touch the patched files, rebases and signs again, and
re-checks signature, parent and patch id; at most three attempts. The local
verification then ran on an older base, so CI on the pushed sha stays the
proof.

A script that updates a trust anchor (a manifest of protected paths and its
stored hash) first compares the current anchor with the previous manifest and
stops on drift before overwriting anything, and hashes the new manifest
independently from the patched head, not from the script's own output.

Before writing a patch for a protected pipeline, read the rules of the
test-integrity gate and of any hygiene test on the agent instruction files
(line limits, named scripts that must exist): inverting or renaming a guard
test can count as a removal that demands an explicit trailer, and a hygiene
test can block the patch.

An owner-side publish gate for agent work uses an **allowlist**, not a
denylist: only documentation markdown may go out unsigned; code, tests,
build files, hooks and CI files wait for a signature. A denylist of
dangerous paths proved leaky review round after review round (a missed path
or a renamed file slips through), an allowlist fails closed. Whenever the
rules say "pipeline and gate files are protected", pair them with this
allowlist rule and a must-fail test per class. A new file class waits for a
signature by default (fail-closed); adding it to the allowlist is an
explicit, reviewed change, never a silent one.

Also check that the files that decide the gate (scan script, wrapper,
sabotage drill) are under the same protection. If they are not, a weakening
can slip past it: report that as a finding.
