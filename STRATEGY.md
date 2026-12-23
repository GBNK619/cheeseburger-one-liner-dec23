# Strategy

One line, 160 characters max, and it still has to cook like a real
McDonald's-style cheeseburger. Approach:

- **Sequence as recipe**: toast → smash/sear → melt → dress → close →
  wrap → eat. Semicolons separate the three acts (bun, patty, assembly)
  so the line reads as steps, not a list.
- **Specifics over adjectives**: 45g beef (the classic thin patty),
  90s/side sear, 2 pickles, 1-minute wrap — the wrap is the insider
  move that steams the bun soft and marries cheese to patty, exactly
  how the real thing gets its texture.
- **Every required ingredient named**: soft bun, beef, American cheese,
  pickles, minced onion, ketchup, mustard — validated in code so an
  edit can never silently drop one.
- **Budget**: 159/160 characters. The last spare characters bought
  "soft" for the bun rather than filler; "devour" closes with appetite
  instead of a flat "serve".
- **Guards in main.ts**: single-line check, 160-char cap, required
  ingredients, and a gram amount + seconds timing must be present, so
  the entry can never degrade into a shopping list.

Validated locally before submission.
