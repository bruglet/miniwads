// Visit the wiki for more info - https://kubejs.com/
console.info('Hello, World! (Loaded server example script)')

PlayerEvents.tick(event => {
    if (event.player.getMainHandItem().id === 'minecraft:iron_sword' || event.player.getOffHandItem().id === 'minecraft:iron_sword') {
        event.player.tell(event.player.getMainHandItem().getHoverName().getString())
    }
});