function setPlaying(title, system) {
  return {
    details: title,
    state: system,
    startTimestamp: Date.now(),
    largeImageKey: 'boxshelf',
  };
}

function setBrowsing(totalGames) {
  return {
    details: 'Browsing the library',
    state: `Exploring ${totalGames} games`,
    startTimestamp: Date.now(),
    largeImageKey: 'boxshelf',
  };
}

module.exports = {
  setPlaying,
  setBrowsing,
};
