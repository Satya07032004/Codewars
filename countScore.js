// Our football team has finished the championship.

// Our team's match results are recorded in a collection of strings. Each match is represented by a string in the format "x:y", where x is our team's score and y is our opponents score.

function points(games) {
  let xPoints = 0;
  for (let i = 0; i < games.length; i++) {
    let pointsArr = games[i].split(":");
    if (Number(pointsArr[0]) > Number(pointsArr[1])) {
      xPoints += 3;
    } else if (Number(pointsArr[0]) === Number(pointsArr[1])) {
      xPoints += 1;
    }
  }
  return xPoints;
}
