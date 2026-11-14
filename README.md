# Mysterious Organism

A small JavaScript project that simulates the DNA of *Pila aequor* (P. aequor), a newly discovered organism living near hydrothermal vents at the bottom of the ocean. The script generates random 15-base DNA strands, wraps them in specimen objects, and lets you mutate, compare and evaluate them.

## Motivation

This project is a part of the Full-Stack Engineer Path

## Features

- Generate random DNA bases (`A`, `T`, `C`, `G`) and random 15-base strands.
- Create specimen objects with `pAequorFactory(specimenNum, dna)`.
- `mutate()` – changes one random base to a different base.
- `compareDNA(otherPAequor)` – logs the percentage of DNA two specimens have in common.
- `willLikelySurvive()` – returns `true` if at least 60% of the bases are `C` or `G`.
- Builds a batch of 31 specimens that are likely to survive and prints them.

## Tech/framework used

**Built with:**

- JavaScript (plain, no dependencies)
- Node.js

## Code style

No linter or formatter is configured. The code uses 4-space indentation, arrow functions and `const`/`let`.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mysterious-organism
   ```
2. Make sure [Node.js](https://nodejs.org/) is installed. There are no dependencies to install and no environment or database setup.
3. Run the script:
   ```bash
   node pAequor.js
   ```

## Usage examples

Running `node pAequor.js` prints an array of 31 specimens that are likely to survive, each with a `specimenNum` and a 15-base `dna` array.

To try the other methods, add code to the bottom of [pAequor.js](pAequor.js):

```js
const a = pAequorFactory(1, mockUpStrand());
const b = pAequorFactory(2, mockUpStrand());

a.mutate();               // mutates one random base and returns the DNA
a.compareDNA(b);          // logs e.g. "specimen #1 and speciment #2 have 33% DNA in common."
a.willLikelySurvive();    // true or false
```