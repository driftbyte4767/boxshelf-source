const { Client } = require('@xhayper/discord-rpc');

const clientId = '1579138501159551046';

const client = new Client({ clientId });

client.on('ready', () => {
  console.log('Discord RPC is ready');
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

module.exports = {
  setPlaying,
  setBrowsing,
  connect,
};
