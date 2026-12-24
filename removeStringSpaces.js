function noSpace(x) {
  let result = [];
  x.split("").forEach((x) => {
    if (x !== " ") {
      result.push(x);
    }
  });
  return result.join("");
}
