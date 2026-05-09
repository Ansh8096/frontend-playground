## Types of CSS
-----------------

1. inline -- p1(high priority)
2. internal -- p2(medium priority)
3. external -- p3(low priority)

## properties:
----------------

1. width
2. height
3. font-size
4. font weight
5. color & bg color
6. Selectors 
    - universal
    - element
    - id
    - class
7. units (reference- proj-2)
    - px, %    
    - vw (view width- takes width from body), vh (view height - takes height from body)
    - em (depends on parent font size), rem (depends on root element (<html>) font size)
     


Pseudo-elements and Pseudo-classes Overview
---------------------------------------------

In CSS, both pseudo-elements and pseudo-classes are used to style specific parts or states of elements,
but they do this in different ways:     

1. Pseudo-classes: These apply styles to an element based on its state or condition, such as when an element is hovered over, focused,
even its position relative to siblings. (reference- proj-4)
2. Pseudo-elements: These allow you to style specific pahs of an element, like the first letter, first line, or even inserting new content
before or after the element's content. (reference- proj-5)


   DISPLAY  (proj-6)
--------------------------

Display: it is very easy if you understand how it works  

sets whether an element is treated as a block or inline boy and the layout used for its children

What is block : in html each tag have their nature like inline or biock just like div and span, Eg: if you h1 and again h1 both will come one by one it's called block nature

Note: If an element is a block-level element, it takes up the entire width of the row, and no other elements can appear beside it-just like a lion in the
jungle, ruling over its space alone (similar to how only pe block-level element fits in a row).

but when we make block and inline-block the it will allow other elements can appear beside it

Inline elements other elements can appear beside it if these is space
on the other hand, are like monkeys-they're flexible and allow other elements to sit beside them in the same line, leaving space around them.

**If you make any element inline then you cannot change it's width and height**

Inline: this is will make block and inline-block


   POSITION (proj-7)
---------------------------

position controls how an element is placed on the page.

types:  
   - absolute: Removed from normal flow, Does not keep original space, we can set anywhere on the screen...
   - relative: 