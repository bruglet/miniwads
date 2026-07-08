// register new things when game first loads
StartupEvents.registry('block', event => {
  event.create('mammothwool')
    .displayName('Mammoth Wool')
    .material('wool')
    .hardness(0.8)
    .resistance(1.5)
    .tagBlock("minecraft:mineable/shovel")
    .tagBlock("minecraft:wool")
    .requiresTool(false)
})

StartupEvents.registry('item', event => {
  event.create("thick_string")
    .displayName('Thick String')
})

StartupEvents.registry('mob_effect', event => {
  event.create('heavy')
    .modifyAttribute(
      "minecraft:generic.gravity",
      '5453e5fb-0ded-4b81-8f8d-5efadcbda04e',
      2,
      'add_multiplied_total'
    )
    // so why does probejs not surface the valid strings?
    .color()
})

StartupEvents.registry('attribute', event => {
  event.create('pinklevel')
    .displayName('Degree of Pinkness')
    .modifyAttribute(
      [
        "minecraft:generic.movement_speed",
        '5453e5fb-0ded-4b81-8f8d-5efadcbda04e',
        0.5,
        'add_multiplied_total'
      ],
      [
        "minecraft:generic.attack_damage",
        '5453e5fb-0ded-4b81-8f8d-5efadcbda04e',
        0.5,
        'add_multiplied_total'
      ]
    )
    .color(pink)
})