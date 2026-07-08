// not required by kubejs, used to import helper typings for IDE autocomplete, tbh idk when I even added this???
const { ingredient } = require("@package/dev/latvian/mods/kubejs");

ServerEvents.recipes(event => {
  event.shapeless('kubejs:mammothwool', [
    "kubejs:thick_string",
    "kubejs:thick_string",
    "kubejs:thick_string",
    "kubejs:thick_string",
  ])
  event.shaped("minecraft:leather_leggings", [
      'AAA',
      'ABA',
      'A A'
  ],
  {
    A: "kubejs:mammothwool",
    B: "minecraft:shears"
  })
  // damage the item used as a part of the recipe rather than consuming the item, the number after dictates durability used
  .damageIngredient("minecraft:shears", '1')
})

ServerEvents.recipes(event => {
  // remove by recipe ID
  [
    "minecraft:iron_ingot_from_smelting_iron_ore"
  ]
  .forEach((recipeID) => event.remove({id: recipeID}));
  // remove all by input of recipe
  [
    "minecraft:diamond"
  ]
  .forEach((ingredientID) => event.remove({input: ingredientID}));
  // remove all by output of recipe
  [
    "minecraft:gold_ingot"
  ]
  .forEach((ItemID) => event.remove({output: ItemID}));
})