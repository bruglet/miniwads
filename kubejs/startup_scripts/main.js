// Visit the wiki for more info - https://kubejs.com/
console.info('Hello, World! (Loaded startup example script)')

if (playerItem.mainHandItem) {
  StartupEvents.init(event => {
    event.playerEvents.tell('i am him')
  })
};

