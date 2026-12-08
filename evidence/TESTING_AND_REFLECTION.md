# Assignment 04 — Evidence and reflection worksheet

**Do not mark an unperformed test PASS.** Add your own real test observations, screenshots, dates, and browser versions before submitting.

## Logic design notes (rewrite in your own words after verifying code)
- Part A validates integer inputs 1–100 before decrementing remaining attempts. Each valid submission, including repeated numbers, counts. Correct guesses or exhausted attempts trigger a new round and a freshly generated secret.
- Part B shuffles pairs, previews pictures, then hides them. First click reveals one; second click either locks a match (+10), or applies −5 and hides the pair after a delay. When all pairs are matched, the timer stops and the score can be saved.
- Overtime uses whole seconds elapsed after zero, continuing until all pairs match. Data persists only in localStorage.
- Graduate additions: adaptive difficulty in both games, saved achievements, and local image-upload/theme customization.

## Real tests to perform

| Test | Steps | Expected | Actual observation | Browser/version | Result |
|---|---|---|---|---|---|
| Invalid blank guess | Submit empty input | No guess consumed | NOT TESTED | — | Pending |
| Fraction / out of range | Submit 1.5, 0 and 101 | Rejected without attempt | NOT TESTED | — | Pending |
| Repeated valid guess | Submit 50 twice | Two attempts consumed | NOT TESTED | — | Pending |
| Exact boundaries | Submit 1 and 100 | Accepted as valid guesses | NOT TESTED | — | Pending |
| Wrong card pair | Flip two different images | −5, brief lock, then hide | NOT TESTED | — | Pending |
| Double click same card | Select a revealed card again | No second choice counted | NOT TESTED | — | Pending |
| Correct card pair | Flip identical cards | +10, stay face up | NOT TESTED | — | Pending |
| Overtime | Let clock reach zero; wait 3 full sec | −3 and play continues | NOT TESTED | — | Pending |
| Finish + save | Match all pairs, blank name | Anonymous saved; timer stops | NOT TESTED | — | Pending |
| Leaderboard | Finish 6 rounds incl. ties | Top five; older tie first | NOT TESTED | — | Pending |
| Achievements | Finish without mistakes | New badge shown and persisted | NOT TESTED | — | Pending |
| Custom images | Upload valid images then new game | Tiles show supplied pictures | NOT TESTED | — | Pending |
| Mobile viewport | Narrow browser to 375px | Cards fit without overflow | NOT TESTED | — | Pending |

## Bug encountered and fix — fill using your actual work
- What happened?
- How did you reproduce it?
- Why did it happen?
- What changed?
- What happened after re-testing?

## Browser / validators
- Browser 1 name, version, date: TO RECORD
- Browser 2 name, version, date: TO RECORD
- W3C HTML result and screenshot: TO CAPTURE
- W3C CSS result and screenshot: TO CAPTURE
- Live CODD URL checked: TO VERIFY

## Reflection — write in your own voice
- One trade-off / limitation:
- One improvement for a future version:
- Your own rationale for adaptive difficulty:
- AI/tools used (disclose in line with instructor policy): AI-assisted reference code and development guidance; specify your actual contributions and modifications.
