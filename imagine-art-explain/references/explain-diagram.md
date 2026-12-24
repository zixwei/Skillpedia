# Explain: diagram mode

A mode of the `explain` skill; its shared rules apply here too.

A diagram is right when every box has the right name and every arrow points the right way. Image models are
good at style and poor at structure: they drop nodes, duplicate labels and reverse arrows. So this mode gets
the structure right as plain text first, then renders it the way that keeps it exact.

Read `references/explain-design.md` (reading order, labels, colour, text-in-image limits, the checklist) and
follow `references/imagineart-tools.md` for every generation, especially rule 6, "Text stays exact".

## Step 1: intake

- **What it explains**: the process, system or concept, and the question the diagram answers ("How does a
  payment reach the merchant?").
- **Audience**: experts read dense diagrams; beginners need fewer nodes and plainer words.
- **Source**: documentation, notes, code, a whiteboard photo, or the user's explanation. Ask for the real
  names of components, steps and actors.
- **Where it goes and at what size**: a doc or wiki (16:9 or 4:3), a slide (16:9, see `references/explain-slides.md`), a
  lesson (`references/explain-lesson.md`), a poster, a social post (4:5).
- **Look**: technical and neutral, or illustrated; brand palette from `brand-kit` if any.

## Step 2: pick the diagram type

| The content | Diagram | Reading order |
|---|---|---|
| Steps with decisions | Flowchart (start, steps, yes or no branches, end) | Top to bottom or left to right |
| Components and how data or requests move | System architecture (boxes, labelled arrows, boundaries) | Left to right, user on the left |
| Steps that repeat | Cycle | Clockwise from the top |
| Parts of an object, organism or device | Labelled anatomy-style diagram (an illustration with leader lines) | Top to bottom, or by importance |
| Ideas and how they relate | Concept map (nodes joined by labelled links) | Centre outwards |
| Roles over time | Swimlane or sequence diagram | Left to right in time |
| Levels or categories | Tree or nested boxes | Top down |

Keep to about five to nine nodes per diagram. A bigger system becomes an overview diagram plus one detail
diagram per part.

## Step 3: write the nodes and edges as a list

Write the structure in plain text before anything is drawn:

```
Nodes:
1. Customer
2. Checkout page
3. Payment gateway
4. Card network
5. Issuing bank
6. Merchant account
Edges:
1 -> 2: enters card
2 -> 3: sends payment request
3 -> 4: requests authorisation
4 -> 5: checks funds
5 -> 4: approves or declines
4 -> 3: returns result
3 -> 6: settles funds (1 to 2 days)
```

Check it with the user: every node named as they name it, every edge in the right direction with its label,
nothing missing, nothing extra, the order of steps right. If the user's environment can render diagram code,
also give it as Mermaid (or PlantUML, Graphviz) so they can preview the structure:

```
flowchart LR
  A[Customer] -->|enters card| B[Checkout page]
  B -->|sends payment request| C[Payment gateway]
```

Get a yes on the structure before any styling or generation.

## Step 4: choose the render path

**(a) Exact, in code, when the environment can write and render files.** Render the approved structure as
Mermaid, SVG or HTML, with the exact labels, and export a PNG or SVG. ImagineArt adds the style:

- spot illustrations or icons for the nodes in one `generate_image_batch` call (up to 50 prompts, the same
  style sentence in each, "no text, no letters, no logos"), offering `gpt-image-2.5-flare` with `background`
  "transparent" so they sit cleanly on the layout;
- a background or illustrated base (the object for an anatomy-style diagram) with one `generate_image` call,
  without labels; the labels and leader lines are set in code on top.

**(b) Generated whole, when there is no code environment and the diagram is small** (up to about six nodes
with short labels). One `generate_image` call with a text-capable model offered by name (section 7 of
`references/explain-design.md`) and every node and arrow spelled out:

```
Clean flat diagram, 16:9, white background, navy boxes with white text, one coral accent. Five rounded boxes
left to right, joined by single arrows pointing right: "Customer", "Checkout", "Gateway", "Card network",
"Bank". One arrow from "Bank" curving back to "Gateway", labelled "approve or decline". No other text, no
extra boxes, no icons with letters.
```

Confirm the count before generating ("Make the base illustration and 6 icons now?").

## Step 5: verify every label and arrow

Against the list from Step 3, on the finished image:

- every node is present once, spelled exactly; no extra or invented boxes;
- every arrow exists, points the right way and carries the right label;
- the reading order matches the type; numbered steps are in sequence;
- the checklist in `references/explain-design.md`, section 9.

On path (b), name each error and fix it with one targeted regeneration that restates the exact structure, or an
edit with the image as `image_url` naming the single fix. After two failed tries, switch that diagram to path
(a) or to a text-free base with labels set in a design tool. Never deliver a diagram with a reversed arrow or
a wrong label.

## Output

1. The diagram type and the approved node and edge list (and the Mermaid source if made).
2. The render path and the prompts as sent.
3. The finished diagram, verified node by node and arrow by arrow.
4. Alt text that walks the diagram in reading order, and a source credit if it follows published material.

## Rules that protect the user

- **No invented structure**: no plausible-looking component, step or number that the source does not have.
- **Arrows verified** as well as labels, and branches labelled rather than told apart by colour.

## The five-minute version

Name the diagram type, write the nodes and edges as a list, get a yes, render it in Mermaid or SVG if the
environment allows (with ImagineArt icons), otherwise generate it with a text-capable model, and check every
label and arrow before handing it over.
