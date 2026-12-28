function DNAtoRNA(dna) {
  // create a function which returns an RNA sequence from the given DNA sequence
  return dna
    .toUpperCase()
    .split("")
    .map((x) => (x === "T" ? "U" : x))
    .join("");
}
