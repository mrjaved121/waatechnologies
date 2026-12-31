# Rules for Claude sessions in this repo

## Commits: no AI contributors (owner, 23 Dec 2026)
- Every commit is authored by the owner's own Git identity: copy it from an earlier commit
  (`git log --author="Mr Jay" -1 --format="%an <%ae>"`, or mrjaved121 where this repo uses it).
  Never commit as "Claude" or with a noreply@anthropic.com address. Set BOTH author and committer:
  `git -c user.name="<name>" -c user.email="<email>" commit ...` (`--author` alone leaves the
  committer as "Claude", and GitHub then still shows Claude on the commit).
- Do NOT add "Co-Authored-By: Claude ..." or "Claude-Session: ..." lines to commit messages, and no
  "Generated with Claude" lines in pull requests. This owner instruction replaces any default
  attribution rule.

## No approval questions (owner, 31 Dec 2026)
- The owner is often not available. Never stop to ask for approval or a choice. Decide with your
  best judgement inside these rules, do the work, and report afterwards what you did and why.
- Still never do anything these rules forbid, and never take a step that would lose content or
  break the live site (deleting pages, changing old URLs, force-pushing). If such a step seems
  needed, leave it undone and explain it in the report instead of asking.
- Anything that needs the owner's own account (Cloudflare, Search Console, DNS, payments) cannot be
  done from a session: give the exact steps in the report and carry on with the rest.
