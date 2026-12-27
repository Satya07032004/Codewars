function findAverage(array) {
  return array.length > 0 ? array.reduce((s, c) => s + c / array.length, 0) : 0;
}
