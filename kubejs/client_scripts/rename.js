// highPriorityAssets is a function that runs before the game loads, allowing you to modify assets before they are loaded into the game
ClientEvents.highPriorityAssets(event => {
  // create const rename, which takes an item and a new name, and adds the new name to the lang file
    const rename = (item, newName) => event.addLang(Item.of(item).item.getDescriptionId(), newName)
    rename('minecraft:jungle_leaves', '§2Jungle Foliage')
    rename('minecraft:jungle_log', '§aJungle Timber')
})