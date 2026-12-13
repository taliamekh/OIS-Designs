# Confirmed preferences and corrections

## November 11, 2026 — Unity room-scanning role

- Talia is building the Unity app independently. A separate company team is developing the scanning code, which she has not received yet. She has no in-person access to teammates. Keep app development and test builds moving before scanner integration.
- Explain the solo Windows workflow in point form, with iPhone first and Android support planned. Use the cloud build and direct device testing route without relying on another person's hardware.

## November 9, 2026 — GitHub and original phase tracking

- Publish code and plan checkpoints consistently to `https://github.com/taliamekh/OIS-Designs.git` under the verified `taliamekh` GitHub identity, never an anonymous placeholder author.
- Use the original numbered phases in `docs/planning/PHONE_APP_PLAN.md` when reporting or assigning phase work. Keep a live mapping of implementation, testing and open gates; generic work-package names do not replace the plan.
- This explicit push authorization supersedes earlier no-publish instructions for this repository. Coordinate the shared checkout through one Git publisher and preserve each worker's ownership.

## November 9, 2026 — next phase after the furniture library

- Once the furniture library is genuinely finished, assign that same chat to the full 3D experience of placing items in spaces and showing the complete house through different viewing options, using Home Planner as a reference.
- Continue from the existing app's 3D placement, room/floor navigation and Walk implementation. The requested direction is confirmed; exact camera presets, visibility controls and visual styling remain implementation proposals to evaluate against the verified reference and phone usability.
- Coordinate production-file ownership with the app chat and test the integrated result. A separate browser viewer does not establish that the Expo/native app supports the same features.

## November 9, 2026 — overnight coordination

- The user appoints the coordination chat to sequence the existing build chats, integrate their phases and ensure proper testing.
- No participating build chat should declare the overall effort finished before the six-hour mark. After milestones, continue unmet plan features, defect fixes and concrete improvements. Individual completed items may still be recorded accurately; do not invent progress or add arbitrary scope to fill time.

## November 9, 2026 — phone usability during implementation

- Paint only the selected wall face; never recolour the other room-facing side of a shared wall. Make applying the same finish to the whole current room easy and explicit.
- Research credible wall finishes and present useful finish options; the earlier mockup wall options are rejected as inadequate.
- Metres/feet belongs in Settings, without a persistent editor unit button.
- Take further workflow inspiration from Home Planner and optimize on an actual phone. Furniture browsing should be a popup/bottom sheet that preserves the room view, rather than a full-screen catalogue.
- Reduce persistent buttons occupying the renderer. Integrate contextual tools smoothly and preserve render space.
- The user needs setup commands run for them, with plain-language explanations; do not assume knowledge of terminals or project folders.

Updated November 8, 2026, from direct user feedback.

## Use

- A fluid editor with consistent controls and component treatments throughout the app.
- One shared **Coming soon** badge, in the same right-hand position on both Upload floor plan and Scan Room. Status does not belong in the descriptive text.
- Functional, specific headings and short explanations of actions.
- Plain **ois designs** text in the app. The latest instruction removes the company image logo and supersedes the earlier logo-integration studies.
- Home Planner AI: Room Design 3D, pink logo, by Room Planner Ltd, as a major workflow reference. Verify claims about its UI and distinguish inspiration from our own decisions.
- Reasoned evaluation: defend a design when justified, or correct it with an explanation. Do not merely agree with criticism.
- Short point-form chat responses. Answer questions before making the requested changes when the user explicitly requests that order.
- Door choices including swinging, sliding and double doors. Show placement dimensions from both room-facing sides of a shared wall.
- A plan that explicitly handles different ceiling heights.
- Keep ceiling height on the same dimensions page as width and depth, with metres/feet selection.
- Generic creation entry: select a room type or whole floor plan, then a starting shape or draw from scratch. Keep the first three creation options.
- Clear project design navigation, with one entry point per action on each screen. Prioritise the room visual over persistent controls.
- Furniture moves directly by dragging in both 2D and 3D, with optional quick moving of unlocked items, per-item lock/unlock, and a walkthrough mode that blocks all editing.
- Undo/redo use accessible icon buttons. No Centre item or furniture nudge/directional control buttons.
- At least ten visibly distinct flooring materials, wall colour wheel/HEX, wall textures and sheens; colour variants alone do not count as flooring choices.
- Baseboard profiles, height, projection, finish and door/corner handling. Optional close-up measurements/photos for matching actual trim.
- Door type selection uses visual examples; position doors on the actual floor plan. Retain last-used door settings and support repeat placement.
- Real 3D furniture assets developed alongside the manual editor, before scanning. Cover all rooms, coordinated themes, colour/material variants, bed sizes/types, search and useful filters.
- A reusable sourced Home Planner reference file, with verified behaviour separated from unknowns and OIS-specific decisions.
- After this design round is approved, guide setup and recreate the approved design in Expo using a complete parity checklist. Do not silently omit features or begin app implementation before that approval.

## Avoid

- Unrequested slogans or marketing filler. Specifically rejected: “Build the plan. Make it yours.”, “Your space, considered”, and “Plan with clarity”. Apply this correction to similar filler elsewhere, including the catalogue and upload screens.
- Inconsistent availability labels, duplicated navigation and forced next-step buttons for tasks users should be able to choose in the editor.
- Claiming the navigation was copied from Home Planner when it was an original, unvalidated choice.
- Treating a wall-height field as a complete solution for mixed, sloped or double-height ceilings.
- Obvious commentary such as “Living room and kitchen share one wall”. Keep instructions only when needed to use a control or understand a state.
- Repeated Add actions on the same screen, unexplained navigation after removing tabs, and extra pages for closely related dimension fields.

## Do not infer approval

The user has not approved the current colours, furniture looks, logo variant or revised navigation. The confirmed company/reference and requested behaviours are requirements; proposed styling remains reviewable.

## November 9, 2026 — implementation and unattended work

- The user explicitly requests a new Expo implementation chat and autonomous overnight building, research, testing and improvement. This authorizes starting the real app from the current round 3 baseline; do not keep waiting for a separate design-approval message. It does not mean every proposed visual detail has been endorsed.
- Guide the one-time phone/account setup clearly, then continue without questions while the user is absent. Resolve reversible implementation choices from the existing requirements, record assumptions, and work around blocked external services.
- The furniture library must contain at least **300 distinct designs**. Recolours, material variants, size-only variants and repeated geometry do not count as additional designs. Quality, all-room coverage, coordinated themes, useful filters and genuine model variety matter alongside the count.
- Keep the app and furniture chats working on separate owned files. Do not turn overnight work into repeated requests for permission, small-batch stopping points or inflated completion claims.
