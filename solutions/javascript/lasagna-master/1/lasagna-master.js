export function cookingStatus(remainingTime) {
  if (remainingTime === 0) {
    return 'Lasagna is done.'
  }
  else if (typeof remainingTime === 'number'){
    return 'Not done, please wait.'
  }
  else {
    return 'You forgot to set the timer.'
  }
}
export function preparationTime(layers,time = 2) {
  return (layers.length * time)
  
}
export function quantities(layers) {
  let noodles = 0;
  let sauce = 0;
  for (let i = 0; i < layers.length ; i++){
    if (layers[i] === 'noodles'){
      noodles += 50
    }
    else if (layers[i] === 'sauce'){
      sauce += 0.2
    }
  }
  return {
    noodles: noodles,
    sauce: sauce
  }
}
export function addSecretIngredient(friendsList, myList) {
  myList.push(friendsList[friendsList.length - 1]) 
}
export function scaleRecipe(recipe, portions) {
  const scaledRecipe = {};
  const factor = portions / 2;

  for (const ingredient in recipe) {
    let i = recipe[ingredient] * factor 
    scaledRecipe[ingredient] = i
  }

  return scaledRecipe;
}