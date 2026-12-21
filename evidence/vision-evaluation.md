# Evidence: migrating image reading to a self-hosted model

Status: **Rolled out.** The 24-of-25 scores, the rollout steps and the zero-spend result are from the work. The page layout is reconstructed.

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

| Step | Share of image-question traffic |
|---|---|
| 1 | 20% |
| 2 | 60% |
| 3 | 100%, paid reader kept as fallback |

What I look for before each step, as a general template rather than a record of this rollout: no rise in failed requests, no rise in reported wrong answers on names or amounts, and the candidate staying available. If any fails, traffic returns to the paid reader. Real thresholds are not published.

## Result

Third-party API spend on image interpretation was zero over the observed period. The paid model stayed configured as a fallback; a configured fallback is not the same as a used one, so the claim rests on recorded spend during the review period. The duration of that period is not published here.

## Next checks

Handwriting, several images in one question, and misread amounts were not in the 25 cases. They are the next checks on live traffic, and the paid fallback stays until they pass. Spend figures are not published.
