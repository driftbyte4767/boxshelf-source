const { Client } = require('@xhayper/discord-rpc');

const clientId = '1579138501159551046';
let currentState = null;
let stateStartedAt = null;

const client = new Client({ clientId });
let currentActivity = null;
client.on('ready', () => {
  console.log('Discord RPC is ready');

  if (currentActivity !== null) {
    updateActivity(currentActivity);
  }
});

function setPlaying(title, system) {
  transitionTo('PLAYING', true);
  return {
    details: title,
    state: system,
    startTimestamp: stateStartedAt,
    largeImageKey: 'boxshelf',
  };
}

function setBrowsing(totalGames) {
  transitionTo('BROWSING');
  return {
    details: 'Browsing the library',
    state: `Exploring ${totalGames} games`,
    startTimestamp: stateStartedAt,
    largeImageKey: 'boxshelf',
  };
}

function connect() {
  return client.login();
}

function updateActivity(activity) {
  currentActivity = activity;
  return client.user
    ?.setActivity(activity)
    .catch((error) => console.error(error.message));
}

function transitionTo(newState, force = false) {
  if (newState !== currentState || force) {
    currentState = newState;
    stateStartedAt = Date.now();
  }
}

module.exports = {
  setPlaying,
  setBrowsing,
  connect,
  updateActivity,
};
