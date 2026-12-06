const { Client } = require('@xhayper/discord-rpc');

const clientId = '1579138501159551046';

const client = new Client({ clientId });
let currentActivity = null;
client.on('ready', () => {
  console.log('Discord RPC is ready');

  if (currentActivity !== null) {
    updateActivity(currentActivity);
  }
});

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

function connect() {
  return client.login();
}

function updateActivity(activity) {
  currentActivity = activity;
  return client.user
    ?.setActivity(activity)
    .catch((error) => console.error(error.message));
}

module.exports = {
  setPlaying,
  setBrowsing,
  connect,
  updateActivity,
};
