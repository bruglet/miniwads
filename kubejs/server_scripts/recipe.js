// not required by kubejs, used to import helper typings for IDE autocomplete, tbh idk when I even added this???
// const { minecraft } = require("@package/dev/latvian/mods/kubejs/recipe/schema");
// aura loss

let auraLoss = '"I\'m him and this is my wad \s\t\r\i\n\g\."';

ServerEvents.recipes(event => {
  event.shapeless('kubejs:mammothwool', [
    'kubejs:thick_string',
    'kubejs:thick_string',
    'kubejs:thick_string',
    'kubejs:thick_string',
    'kubejs:ismind_oil',
    'kubejs:ismind_oil',
    'kubejs:ismind_oil',
    'kubejs:ismind_oil',
    'kubejs:ismind_oil',
  ])
  event.shaped('minecraft:leather_leggings', [
    'AAA',
    'ABA',
    'A A'
  ],
  {
    A: 'kubejs:mammothwool',
    B: 'minecraft:shears'
  })
  // damage the item used as a part of the recipe rather than consuming the item, the number after dictates durability used
  .damageIngredient('minecraft:shears', 1)
})

// example: remove by array, create a list containing IDs, visit each entry and run event.remove for each entry
// best for things with multiple entries, although you can also just pass the entire array directly.
ServerEvents.recipes(event => {
  // remove by recipe ID
  [
    'minecraft:iron_ingot_from_smelting_iron_ore',
    'minecraft:gold_ingot_from_smelting_gold_ore',
    'minecraft:copper_ingot_from_smelting_copper_ore'
  ]
  .forEach((recipeID) => event.remove({id: recipeID}));
  // remove all by input of recipe
  [
    'minecraft:diamond',
    'minecraft:gold_ingot',
    'minecraft:iron_ingot'
  ]
  .forEach((ingredientID) => event.remove({input: ingredientID}));
  // remove all by output of recipe
  [
    'minecraft:gold_ingot',
    'minecraft:iron_ingot',
    'minecraft:copper_ingot'
  ]
  .forEach((ItemID) => event.remove({output: ItemID}));
});

// example: removing directly or directly feeding an array
ServerEvents.recipes(event => {
  event.remove({
    id: 'minecraft:iron_ingot_from_smelting_iron_ore'
  })
  event.remove({ 
    input: 'minecraft:diamond' 
  })
  event.remove({
    output: 'minecraft:gold_ingot' 
  })
  // you can also directly feed in an array using an OR group
  // e.g. remove recipes matching 1st ID OR 2nd ID OR 3rd ID
  event.remove({
    or: [
      { id: 'minecraft:iron_ingot_from_smelting_iron_ore' },
      { id: 'minecraft:gold_ingot_from_smelting_gold_ore' },
      { id: 'minecraft:copper_ingot_from_smelting_copper_ore' }
    ]
  })
});