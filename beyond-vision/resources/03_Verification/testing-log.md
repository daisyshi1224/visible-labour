# Visible Labour, Beyond Vision — Verification Protocol and Test Log

**Status (27 November 2026):** The GitHub repository has been updated with an executable accessible-exhibition prototype, but the following **manual tests and participant walkthroughs have not yet been performed or documented**. Do not present this checklist as completed user research.

## A. Repository and functional verification
- [ ] Open https://daisyshi1224.github.io/visible-labour/beyond-vision/ in a private browser window and verify GitHub Pages serves the new route.
- [ ] Verify all 38 original images load from `../assets/`, with original metadata intact.
- [ ] Verify the new stylesheet and script load without network errors.
- [ ] Verify three guided-station images load, with the expected title and source codes.
- [ ] Inspect link targets for the plain-text tour, curatorial blueprint, and this verification record.
- [ ] Verify download of a standalone tactile SVG concept and its readable title/legend.

## B. Keyboard-only walkthrough — record actual results
| ID | Task | Expected outcome | Actual outcome | Date / system | Issue / severity |
|---|---|---|---|---|---|
| K1 | Tab from top of page | Visible skip link is reachable and activates heading navigation | NOT TESTED | | |
| K2 | Toggle High Contrast, Larger Text, Text-first | Each is operable, with keyboard focus and state announced | NOT TESTED | | |
| K3 | Select Station 2 and Station 3 | Correct contents and pressed state, heading receives focus | NOT TESTED | | |
| K4 | Read station without audio | All text content remains available | NOT TESTED | | |
| K5 | Open an image in the original archive | Dialog opens, Close receives focus; Tab remains inside | NOT TESTED | | |
| K6 | Close using Escape | Focus returns to the previously chosen image | NOT TESTED | | |
| K7 | Choose a participatory prompt | Response appears without page movement | NOT TESTED | | |
| K8 | Download SVG concept | User receives local SVG file with meaningful title and legend | NOT TESTED | | |

## C. Screen reader walkthrough
| ID | Environment | Task | Expected outcome | Actual outcome |
|---|---|---|---|---|
| SR1 | iOS Safari + VoiceOver | Header navigation, headings, station selection | Correct name, role, pressed state and heading focus | NOT TESTED |
| SR2 | NVDA + Firefox | Read entire Station 1 without images | Description, source, interpretation, uncertainty and choices are navigable | NOT TESTED |
| SR3 | macOS VoiceOver + Safari | Open and close gallery lightbox | Focus confined, returned on close, useful image and close labels | NOT TESTED |
| SR4 | VoiceOver or NVDA | Toggle controls and choose prompt | Announced current state and updated response | NOT TESTED |

## D. Visual, sensory and cognitive accessibility
- [ ] At 200% browser zoom, text and controls reflow without clipped content.
- [ ] At 320 CSS pixels, no loss of essential content or horizontal scrolling.
- [ ] Contrast ratio meets chosen WCAG 2.2 thresholds for body text and control outlines; check with a measurement tool.
- [ ] Enlarged text does not overlap source image or captions.
- [ ] No audio plays on load or when changing stations; text is independent of audio.
- [ ] Check volume and stop controls for each synthesized voice and soundmark on relevant browsers.
- [ ] Verify that captions describing soundmark patterns are equivalent wayfinding information.
- [ ] Confirm the reduced-motion preference is respected.
- [ ] Check the tactile diagrams with at least one person experienced in reading tactile graphics; revise and fabricate a physical sample if possible.

## E. Visitor walkthrough record — actual feedback required
**Do not invent participants or outcomes.** Use this blank template for each voluntary test.

- Date and time:
- Participant descriptor (only with consent, anonymised):
- Device, browser and assistive technology:
- Format/route selected:
- Task(s):
- What worked:
- What was confusing or inaccessible:
- Participant's exact words (only with permission):
- Specific recommended change:
- Version or commit after change:
- Repeat test result:
- Consent and anonymisation status:

Suggested prompts: "Which piece of information did the visual, written or spoken version make easy or difficult to access?" "Did you feel forced into a particular access mode?" "What did the soundmark convey that its caption did not?" "What would you change about the interaction?"

## F. Revision log
| Date | Version/commit | Evidence | Change made | Retest |
|---|---|---|---|---|
| 2026-11-27 | Initial Beyond Vision prototype | Course requirements and original 38-image archive | Three integrated sensory stations, written script, access preferences, soundmarks, SVG concepts and protocols | Pending user test |

## G. Unresolved scope and honesty notes
This is an **interactive digital prototype** and detailed curatorial protocol. It is not yet an accessibility-certified public museum, a fabricated tactile exhibition or a tested co-design outcome. The tactile diagrams are deliberately symbolic. Descriptions derived from prior catalogue captions still need visual verification against high-resolution originals and ideally review by non-visual readers. The soundmarks are constructed electronic cues, not genuine period audio. No disabled visitors' feedback or accessibility practitioner participation has been verified in this record. Confirm public archival reproduction permissions.

## H. Report documentation suggestion
Include source URL, public project URL, test date, device and assistive technology, names of the three demonstrator objects, screenshots of actual tests, and a correction log. The report should distinguish an implemented feature from a proposal and an untested feature from a verified one.
