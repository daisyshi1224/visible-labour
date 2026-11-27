# Visible Labour, Beyond Vision
## Track A · Topic 2 · Inclusive Curatorial Architecture and Multi-Sensory Exhibition Protocol
**Prototype location:** https://daisyshi1224.github.io/visible-labour/beyond-vision/
**Original exhibition:** https://daisyshi1224.github.io/visible-labour/
**Historical source:** Western Archives (Hines' Studio), London, Ontario.
**Status:** Curatorial prototype. Tactile fabrication and disability-led user verification remain outstanding.

## 1. Disciplinary argument
This intervention extends the visual archival exhibition *Visible Labour: Everyday Work in Urban Space*. It questions the assumption that looking at photographs is the principal way to access historical knowledge. The same archive is retained for every visitor, and three historical objects act as demonstration sites for integrated written, spoken, spatial, and participatory interpretation. There is **no segregated disability-only edition**.

The central concept is **access-knowledge**, following Aimi Hamraie's discussion of access and the politics of knowing and making. Rather than assuming a curator alone knows what access requires, this prototype treats image descriptions, tactile translations and visitor preferences as knowledge practices that should be developed with disabled visitors. This is an initial proposal, not evidence of completed co-design.

## 2. Exhibition zoning map and multimodal touchpoints
A shared linear outline is provided in `../02_Script/plain-text-tour.txt`.

| Zone | Visitor entry / action | Multimodal touchpoint | Control and feedback | Exit |
| --- | --- | --- | --- | --- |
| A. Orientation | Read introduction, choose tour or archive | Plain language, headings, no autoplay, global text/contrast preferences | Jump links, skip link; preferences report state | Station B, archive C or access guide D |
| B1. Public Work | Select Shop Interior (1920) | Image, description, English speech script, two rising tones, raised-line concept | Play/stop speech, play landmark, read text, download SVG; descriptive labels | B2, B3 or C |
| B2. Women at Work | Select Hosiery Mill Sewing Area (1915) | Image, description, English speech script, three repeated tones, symbolic tactile concept | Same controls; consistent layout | B1, B3 or C |
| B3. Infrastructure | Select Laying Pipes in Trench (1916) | Image, description, English speech script, low then two higher tones, tactile concept | Same controls; self-directed pace | B1, B2 or C |
| C. Original archive | Explore 38 archival images within 6 themes | Images, captions, dates, identifiers; image dialog | Select or close image using keyboard; focus returns to selected item | Other images, B or D |
| D. Access protocol | Review access formats, sensory notices, limitations | Plain text, structured headings, downloadable companion files | No animation, no required feedback | Any zone |
 
### Soundmark specification
- B1: short sine wave tones around 420Hz and 545Hz; caption: *Two ascending tones mark the retail interior*.
- B2: three evenly spaced sine wave tones around 395Hz; caption: *Three repeated tones mark the sewing workplace*.
- B3: tones around 240Hz, 445Hz, 525Hz; caption: *A low tone followed by two higher tones marks the construction site*.
- Start is *manual only*. No loop, ambient background, sound-at-a-distance surveillance, automatic playback or hidden information. Every cue has a written equivalent.
- Soundmarks are fabricated for navigation, **not historical recordings**. Screen-reader access is possible without listening to them.

## 3. Complete Non-Visual Object Translation Guide
Every item in this protocol distinguishes four layers:
1. Archival identification: exact source title, date, catalogue identifier.
2. Descriptive observation: objects and environments verified against original evidence.
3. Curatorial interpretation: meaning inferred from the image and historical research.
4. Documentary limits: details the available source cannot prove.

**Rule:** Do not describe inferred worker identities, spoken words, feelings, original sounds, precise spatial measurements or tactile texture as if directly documented. Do not invent a historical ambient soundtrack. For each image, write a short alt and a longer non-visual description. Provide context in the page, not by overloading the img alt attribute.

### Object 1 — Shop interior
- Source: *Shop interior* (1920), Western Archives, AFC341-S3-I12.
- Short alt: Archival photograph titled Shop interior, dated 1920; the text description follows.
- Long description: This black-and-white photograph is catalogued as a shop interior. The original exhibition describes counters, displayed goods and a commercial work setting. These elements orient the reader to retail labour, while individual identities, dimensions and precise positions require checking against the image.
- Interpretation: Counters divide and organise service, exchange, display and work.
- Limits: no historic sound, interviews, pay data or confirmed measurements.
- Tactile translation proposal: a bold outlined space with two generic counter/work zones and one point of human activity. The numbered shapes **are schematic, not a mapped reconstruction**. Before fabrication, compare against the source photograph and obtain review from a tactile graphics reader.

### Object 2 — Hosiery mill sewing area
- Source: *Hosiery mill sewing area* (1915), Western Archives, AFC341-S8-I11.
- Short alt: Archival hosiery mill sewing image, 1915; detailed text follows.
- Long description: The catalogue title and exhibition caption show a textile work setting with women operating machines. Industrial work is organised through shared space, equipment and repeated tasks. Precise equipment models and worker identities have not been independently verified in this description.
- Interpretation: Women’s visible presence connects technology, labour and factory organisation.
- Limits: no documented ambient sound, worker testimony, wages or measurements.
- Tactile translation proposal: two schematic machine/work zones, one activity marker, with the same three-item legend.

### Object 3 — Laying pipes in trench
- Source: *Laying pipes in trench* (1916), Western Archives, AFC341-S4-SS1-I33.
- Short alt: Archival pipe-laying excavation, 1916; detailed text follows.
- Long description: The catalogued image depicts outdoor excavation and pipe installation. The trench and work activity document infrastructure while it is being constructed. Depth, precise distances and actual placement must be confirmed before a literal raised-line diagram is produced.
- Interpretation: Completed infrastructure hides the labour that produces it.
- Limits: no historical audio recording, eyewitness narrative or measured excavation survey in the present material.
- Tactile translation proposal: trench and adjacent-work zones with one representative activity point, clearly labelled symbolic.

### Tactile production guidelines
- The webpage includes download buttons for *SVG source concepts*, not a claim of an actual tactile version.
- For a functional tactile exhibit: translate verified source features into a raised-line physical graphic, use limited textures, distinct relief, large-print and braille or digital legend options, and test recognition and interpretation with tactile readers.
- An HTML SVG is not itself tactile. A tactile test has **not** yet been conducted.

## 4. Participatory tour guide protocol
The text spoken script and question choices are provided in `../02_Script/plain-text-tour.txt`; the website shows the exact transcript beside each optional spoken rendering.
- Visitors can read first, listen first, or never use audio.
- Every choice is optional, untimed and non-assessed.
- The three prompts are: *Missing voices*, *Spatial relationships*, *Missing evidence*.
- Choosing one opens a brief alternate interpretation, with a live-region announcement. Answers are not sent to a server.
- Neither the script nor the website claims that the visitor is physically in the historical scene. Historical uncertainty is treated as an explicit curatorial dimension.

## 5. Institutional access protocol
**Before entry:** Explain that the exhibition contains historic industrial and excavation imagery, with manually activated beeps and optional generated speech. No flashing or automatic sound is planned. Provide the text guide as an equal route.

**At entry:** Ask visitors which way they prefer to encounter the work without assuming a diagnosis. Respect silence, pause, slower reading, zoom, keyboard access and text-only navigation.

**During use:** Give concise instructions before an audio cue. Every acoustic landmark has text. Audio must never be essential to progress. Do not touch an individual's device or direct their body without consent.

**After use:** Invite feedback voluntarily. Distinguish comments from disabled experts, general usability checks and simulated walkthroughs. Obtain explicit consent before publishing a person's words or screenshots. Keep records anonymous unless permission is given.

**Required verification before final claiming success:** keyboard-only navigation, dialog focus loop, VoiceOver/Safari, NVDA/Firefox or Chrome, 200% zoom/reflow, contrast, image source links, audio controls, clear labels and authentic user feedback.

## 6. Ethical and archival practice
Archival images derive from Western Archives. Confirm reproduction/citation rights for use in a new public course project; preserve source metadata and separate modern creations from historical materials. New soundmarks are interpretive, not recordings from 1915–1920. Clearly distinguish prototypes and proposed tactile fabrication from completed tested access features.

## 7. Course bibliography starting points
- Hamraie, A. *Building Access: Universal Design and the Politics of Disability* (2017/2018 edition as cited in the course reading).
- Ellcessor, E., Hagood, M., & Kirkpatrick, B. (2017). *Toward a Disability Media Studies*.
- Guffey, E. (2021). *In the Wake of Universal Design: Mapping the Terrain*.
- Western Archives, Western University. Hines' Studio archival records; reference codes above.

This is a working curatorial blueprint to be revised after verification, not a claim of completed access certification.
