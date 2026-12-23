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
