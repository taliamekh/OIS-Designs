# Open RUNTIME-015: legacy floor settings

A cabinet accepted by the older placement rule now blocks Apply with untouched floor settings, alignment-only and elevation-only edits. Those actions leave local furniture/wall relationships unchanged. All three failures are reproduced in actual source-matched browser UI; the complete2,100-byte saved library remains byte-identical. Source cases additionally cover name-only. This is a P2editing compatibility limitation,with no observed data corruption.

The [summary](summary.json) pins59compiled-source matches,exact old/current domain sources and the real model tuple. The [synthetic backup](fixture.json) is an old valid5×4mreference-line kitchen with one real retained cabinet0.1.0. A safe-position control allows alignment;the same near-wall position must remain invalid for a new placement.

Owner repair should preserve new physical-clearance and ceiling-conflict guards while evaluating neutral/no-op compatibility. Runtime QA changed no production source. A prepared six-group command/history retest reads this exact immutable fixture,and actual UI/export retest remains required after the owner change.

![Untouched floor settings rejected](legacy-floor-unchanged-rejected390.png)
