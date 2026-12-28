function betterThanAverage(classPoints, yourPoints) {
  return (
    yourPoints >
    (classPoints.reduce((s, c) => s + c, 0) + yourPoints) /
      (classPoints.length + 1)
  );
}
