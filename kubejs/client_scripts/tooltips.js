ItemEvents.tooltip(event => {
  event.addAdvanced(['kubejs:thick_string'], (item, advanced, text) => {
    // add generic tooltip
    text.add(1, [
      Text.translate('tooltip.kubejs.thick_string.desc').darkPurple()
    ])
  })
  event.addAdvanced(['kubejs:mammothwool'], (item, advanced, text) => {
    // add conditional tooltip based on shift being held: prompt to shift
    if (!event.isShift()) {
      text.add(1, [
        Text.translate('tooltip.kubejs.hold').gold(), 
        Text.translate('tooltip.kubejs.shift').yellow(), 
        Text.translate('tooltip.kubejs.see_desc').gold()
    ])
    }
    // else, if shifted, show the description tooltip 
    else 
      if (event.isShift()) {
        // text.add(**1**, the one represents the line number, 1 is right below item name)
        text.add(1, [
          Text.translate('tooltip.kubejs.mammothwool.desc.1').gold(),
        ])
        text.add(2, [
          Text.translate('tooltip.kubejs.mammothwool.desc.2').gold(),
        ])
      }
  })  
})