function areYouPlayingBanjo(name) {
  if (name.slice(0, 1).toLowerCase() === "r") {
    return `${name} plays banjo`;
  } else {
    return `${name} does not play banjo`;
  }
}
