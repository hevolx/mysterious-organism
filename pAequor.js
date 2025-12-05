// Returns a random DNA base
const returnRandBase = () => {
    const dnaBases = ['A', 'T', 'C', 'G']
    return dnaBases[Math.floor(Math.random() * 4)]
}

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
    const newStrand = []
    for (let i = 0; i < 15; i++) {
        newStrand.push(returnRandBase())
    }
    return newStrand
}

const pAequorFactory = (specimenNum, dna) => {
    return {
        specimenNum: specimenNum,
        dna: dna,
        mutate() {
            const randomIndex = Math.floor(Math.random() * this.dna.length);
            let currentBase = this.dna[randomIndex];
            let newBase;
            do {
                newBase = returnRandBase();
            } while (newBase == currentBase);
            this.dna[randomIndex] = newBase;
            return this.dna;
        },
        compareDNA(otherPAequor) {
            // creating two instances of pAequor and comparing their DNA.
            const dna1 = this.dna;
            const dna2 = otherPAequor.dna;
            let identicalDNA = [];

            // iterating through both arrays at the same time and comparing the elements with the same indices
            for (let i = 0; i < dna1.length || i < dna2.length; i++) {
                if (dna1[i] === dna2[i]) {
                    identicalDNA.push(dna2[i]);
                } else {
                    continue;
                }
            }

            // 2. To calculate the percentage, take the number of identical bases, divided by the total number of bases and multiply the result by 100. You can use a method like .toFixed() to limit the number of decimal places seen.
            console.log(`specimen #1 and speciment #2 have ${((identicalDNA.length / dna1.length) * 100).toFixed()}% DNA in common.`);

        },
        willLikelySurvive() {
            const dna1 = this.dna;
            let pAeqour = [];
            let survivalRate = [];

            for (let i = 0; i < dna1.length; i++) {
                if (dna1[i] === 'C' || dna1[i] === 'G') {
                    survivalRate.push(dna1[i]);
                } else {
                    continue;
                }
            };
            if ((((survivalRate.length / dna1.length) * 100).toFixed()) >= 60) {
                // at least 60% 'C' or 'G' bases return true
                //console.log(`${(((survivalRate.length / dna1.length) * 100).toFixed())}%`)
                return true;
            } else {
                // Otherwise, .willLikelySurvive() returns false.
                //console.log(`${(((survivalRate.length / dna1.length) * 100).toFixed())}%`)
                return false;
            }
        }
    }
}

let pAequor = [];
let id = 1
do {
    let specimen = pAequorFactory(id, mockUpStrand());
    if (specimen.willLikelySurvive()) {
        pAequor.push(specimen);
    }
    id++;
} while (pAequor.length <= 30);

console.log(pAequor);

// TODO (optional):
<!--
1. Create a .complementStrand() method to the factory function’s object that returns the complementary DNA strand. The rules are that 'A's match with 'T's and vice versa. Also, 'C's match with 'G's and vice versa. (Check the hint for more details)
2. Use the .compareDNA() to find the two most related instances of pAequor.
-->