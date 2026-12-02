# Finals Study Desk

A personal finals planner for MA 425, CS 381, STAT 417, and CS 373. It maps the uploaded lecture slides into notes-review and practice blocks, tracks completion in local browser storage, and links each topic back to its source slides.

## Run locally

```sh
npm install
npm run dev
```

Progress is saved in the current browser on the current device.

## Exam coverage

- **MA 425:** lectures 6–12.
- **CS 381:** cumulative; 40% before the midterm and 60% after. The pre-midterm portion ends before minimum spanning trees.
- **CS 373:** cumulative; 30% before the midterm and 70% after. Causality and MLE/MAP (prior) are included before the cutoff.
- **STAT 417:** after the midterm only, beginning with distribution-free methods.

The schedule completes post-midterm work for both cumulative courses before starting either course’s pre-midterm review. It uses the exam dates and times from the provided calendar image. Topic assignments are kept in `src/data.ts` so they can be corrected as needed.
