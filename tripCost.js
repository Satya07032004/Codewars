// >= 3d :-  $20 discount
// >= 7d :-  $50 discount

function rentalCarCost(d) {
  return d >= 7 ? 40 * d - 50 : d >= 3 ? 40 * d - 20 : 40 * d;
}
