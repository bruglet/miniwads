// Visit the wiki for more info - https://kubejs.com/
console.info('Hello, World! (Loaded server example script)')

kubejs.playerEvents.loggedIn(event => {
    event.player.tell('Hello, ' + event.player.name + ', welcome to the server!');
});