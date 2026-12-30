---
name: paid-generation-credit-guardrails
description: Guardrails for spending paid generation credits (video, image, audio). Verify model, parameters and canonical references before generating, state balance and exact cost before submitting, one generation per approval, no silent retries, and reconcile the balance afterwards.
---

# Paid Generation Credit Guardrails

## Prepare before any credit moves

- Read the service documentation and the actual interface before the first generation. Confirm the model, its prompt limits per shot, whether it supports multi shot or keyframes, how subject references work, and which settings default to values the user did not ask for.

- Use the canonical references for the project, not the nearest similar files. Name where each reference came from and when it was made, and check distinctive traits, scale between subjects and established behaviour against the source material before writing the prompt. A reference grabbed because it was close at hand carries the wrong design into every generation.

- Write camera choreography as a closed loop. Every move needs its return or its end state, because a tilt up with no instruction after it leaves the camera tilted for whatever follows, and chained beats in one continuous shot need multi shot or keyframes rather than timestamps the model may not obey.

- Check the storyboard stills before spending on video. Confirm the exact aspect ratio the generation will use, continuity of posture, props and geography between vignettes, point of view and gaze direction, and that nothing the prompt forbids has appeared. Fix the still first, since a wrong vignette becomes a wrong and paid clip.

- Iterate the prompt outside the paid service first. Use an approved external model or the user to audit prompt length, contradictions and missing direction, and get the user's approval on the final prompt and storyboard before generating. Approval of an earlier version does not cover a changed prompt.

## Spend once, with the numbers stated

- State the balance, the exact cost the interface shows, and the balance after, before submitting. Set a hard credit cap for the attempt and stop if the shown cost exceeds it, whatever the default settings propose.

- Verify every parameter on the submission screen or in the API call against the brief, including aspect ratio, duration in seconds, resolution, audio on or off, model version and attached references. Interface defaults silently override a brief, and a generation in the wrong orientation or length is credits spent on a clip that cannot be used.

- Submit one generation per approval and never retry silently. When a result fails, report what it cost and what went wrong, and wait for the user to approve another attempt with a changed prompt or setting.

- Prefer an API or connector route when one exists for the same model, so parameters are explicit fields and the submitted values come back in the response. Tell the user first when that route uses a separate balance that does not transfer from the service they already paid for.

- Report progress while a generation runs. A user watching their balance drop with no word from you reads silence as loss of control, so say what was submitted, what it cost and what you are waiting for.

## Account for the result

- Reconcile the balance after the generation against the cost stated before it, using the service history when the figures differ. Report credits spent, balance remaining and whether the clip meets the brief trait by trait, including the deviations.

- Close the browser windows and sessions you opened for the service when the work ends, and say so. Open windows left behind make the user ask what is still running and whether it is costing anything.

## Alternatives for better results

- Test identity and composition with a free still or the cheapest short generation the service offers before a full length clip, when the user approves the smaller spend.

- Keep a reusable prompt template per project with style as a parameter, so a new arc or format changes the style block without rewriting the camera, continuity and negative direction rules that already work.
