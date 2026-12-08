INTRODUCTION
The interface should fill the screen. The default orientation should be portrait. It follows a 6 column grid with a margin of 32px and gutters of 20px.
This document describes the different elements inside the interface and how they must function.

CONTAINER_PHOTO
Contains
- frame
- photo-mask
- photo

A frame will be one of three aspect ratios: square, landscape, portrait. You will determine based on a photos width/height. If portrait its width is 3 columns, and its aspect ratio 4:5. If landscape its with is 4 columns, and its aspect ratio is 16:9. If square its width is 3 columns.
'frame' transitions in over 300ms scaling from 0, and starting from the centre of the finished dimensions. Its easing is ease-in.
'photo-mask' transitions in over 300ms scaling from 0, and starting from the centre of the finished dimensions. It has a 50ms delay from 'frame'. Its dimensions are -48px in height/width that of frame. Its easing is ease-in.
'photo' transitions from an opacity of 0 and a scale of .8 to an opacity of 0 and scale of 1 over 2000ms. Its easing is ease-in. 

TITLE
Contains:
- heading
- container_built (period, bar)

'heading' displays the heading related to the entry.
'period' displays the start and end date related to the entry.
'bar' is a graphic device in the form of a white rectangle.

'heading' should be scaled so that its text fills the width of the parent container. It transitions in letter by letter, with each letter starting with an opacity of 0 and a y-offset of +64px. The transition uses cubic ease in.  The total transition of the heading is 1000ms.

'container_built' displays the start date, followed by an em dash, followed by the end date, followed by a white rectangle that matches the height of the font and fills the width of the container. If there is no end date associated with the entry then it should instead read 'BUILT' followed by the start date, followed by the white rectangle. 'container_built' transitions in as a whole starting with an opacity of 0 and a y-offset of +64px. Its transition is 1000ms, and should begin at the same time as 'heading'.

CONTENT
Contains:
- subheading
- description
- caption

'Subheading', 'description' and 'caption' all relate to fields of the same name in the entry. The width of each of these is 4 columns.

Each transition in immediately one after the other, line by line starting with an opacity of 0 and a y-offset of +32px.