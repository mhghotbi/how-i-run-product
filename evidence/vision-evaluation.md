# Evidence: replacing a paid vision model

Status: **Rolled out.** Reconstructed design; illustrative scale.

## The question

A candidate image reader scored lower than the paid one when asked questions directly. In the product the reader only describes the image, and a separate model writes the answer. So the direct test measures a skill the reader is not asked to use.

## Evaluation design

| Held fixed | Varied | Measured |
|---|---|---|
| Images, questions, answer model, prompt | The image reader only | Share of final answers that were correct |

| Path | Correct final answers |
|---|---|
| Paid reader, then answer model | 24 of 25 |
| Candidate reader, then answer model | 24 of 25 |

A tie on 25 mostly synthetic cases says "no gap large enough to see here". It does not say the two are equal.

## Rollout

| Step | Share of image-question traffic | Moves on when | Falls back when |
|---|---|---|---|
| 1 | 20% | no visible rise in failed or wrong answers | (stop conditions below) |
| 2 | 60% | same | |
| 3 | 100%, paid reader kept as fallback | same | |

Stop conditions (template I use; thresholds not published): a rise in failed requests, a rise in user-reported wrong answers on amounts or names, or the candidate being unavailable. In each case traffic returns to the paid reader.

## Result

Paid API spend on that traffic was zero over the observed period. The paid model stayed configured as a fallback; a configured fallback is not the same as a used one, so the claim rests on recorded spend over a stated window.

## Not shown

Handwriting, several images in one question, and misread amounts were not part of the 25 cases. The real spend figures are not published.
