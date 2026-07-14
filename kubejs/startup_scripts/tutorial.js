// register new things when game first loads
StartupEvents.registry('block', event => { // wait until kubejs is registering blocks, then run the code in {}
  event.create('mammothwool') // creates block
    .displayName('Mammoth Wool') // each line with . changes that same block
    .copyPropertiesFrom('minecraft:white_wool') // copies properties from another block, can be any block
    .hardness(0.8)
    .resistance(1.5)
    .tagBlock([ // tagBlock must be array
        "minecraft:wool", 
        "minecraft:mineable/shovel"
    ]) 
    .requiresTool(false)
})

StartupEvents.registry('item', event => {
  event.create("thick_string")
    .displayName('Thick String')
})

StartupEvents.registry('item', event => {
  event.create("ismind_oil")
    .displayName('Ismind Oil')
})

StartupEvents.registry('mob_effect', event => {
  event.create('heavy')
    .modifyAttribute(
      "minecraft:generic.gravity",
      'kubejs:heavy_gravity', //now uses resourceID instead of UUID
      2,
      'add_multiplied_total'
    )
    // so why does probejs not surface the valid strings?
    .color('#6f6254') // must be string, and hex
})

StartupEvents.registry('attribute', event => {
  event.create('pinklevel')
    .displayName('Degree of Pinkness')
    .range(0, 0, 100)
    .syncable(true) // shares info of the attribute with the client
    .attachToPlayers() // by default, attributes arent assigned to all entities, this gives players it by default
})