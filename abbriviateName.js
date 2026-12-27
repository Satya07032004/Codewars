function abbrevName(name) {
  let newArr = name.toUpperCase().split(" ");
  let short = newArr.map((name) => name[0]);
  return short.join(".");
}
