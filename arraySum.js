function sum(numbers) {
  if (numbers === 0) {
    return 0;
  } else {
    return numbers.reduce((sum, current) => sum + current, 0);
  }
}
