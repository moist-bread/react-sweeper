# REACT SWEEPER

## About

The <b>REACT SWEEPER</b> project is the last instalment of my [Learning React](https://github.com/moist-bread/learning-react) journey, tying it all off with what was explained in the [React Documentation - Escape Hatches](https://react.dev/learn/escape-hatches), and also the beggining of the [Minesweeper Catalogue](https://github.com/moist-bread/minesweeper-catalogue). The objective was to have fun with what I learnt in React and make something I enjoy, so the choice was, of course, minesweeper. This is also kicking off the previously mentioned [Minesweeper Catalogue](https://github.com/moist-bread/minesweeper-catalogue) which will compile various iterations of minesweeper in the programming languages I've learnt over the years.

<img
	src="demo/react-sweeper-demo-1.png"
	alt="react-sweeper-demo-1"
	style="display: block; 
		   margin-left: auto;
		   margin-right: auto;
		   width: auto;">
</img>

The concepts tested were the following:

- [useEffect](https://react.dev/reference/react/useEffect#reference)
- useEffectEvent
- [useRef](https://react.dev/learn/referencing-values-with-refs)
- [Nullish Coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
- [Optional Chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [Interval / Timeout](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval#example_2_alternating_two_colors)

<img
	src="demo/react-sweeper-demo-2.png"
	alt="react-sweeper-demo-2"
	style="display: block; 
		   margin-left: auto;
		   margin-right: auto;
		   width: auto;">
</img>

The game itself has all the features I consider essential for a good minesweeper:
- Safe first click
- Bomb Counter
- Timer
- Double click to reveal surounding tiles
- Undo and Redo with CTRL+Z and CTRL+SHIFT+Z 

For the visuals i decided to go for a new take on the Windows 7 minesweeper with a Frutiger Aero theme. To help me do that I used the component library [Frutiger.js](https://biagio-scaglia.github.io/frutiger-js/) by [Biagio Scaglia](https://github.com/biagio-scaglia). I probably used it in ways that it was never intended for but had fun with it nonetheless.

<img
	src="demo/react-sweeper-demo-3.gif"
	alt="react-sweeper-demo-3"
	style="display: block; 
		   margin-left: auto;
		   margin-right: auto;
		   width: auto;">
</img>

The game is played inside a retro futuristic handheld device from the era of transparent tech. With a responsive pixel art parallax background that changes according to the the mouse position and the state of the game (winning/losing).

<img
	src="demo/react-sweeper-demo-4.gif"
	alt="react-sweeper-demo-4"
	style="display: block; 
		   margin-left: auto;
		   margin-right: auto;
		   width: auto;">
</img>

## Usage

To install dependencies:

```bash
npm audit fix --force
```

```bash
npm run build
```

To run the devolpment branch:

```bash
npm run dev
```

## Resources

### visuals frutiger aero:

- [Frutiger Aero UI & CSS Design System for React by Biagio Scaglia](https://biagio-scaglia.github.io/frutiger-js/)
- [How To Create Different Shapes with CSS](https://www.w3schools.com/howto/howto_css_shapes.asp)
- [Adding a className dynamically in React.js with Tailwind.css - Stack Overflow](https://stackoverflow.com/questions/70820966/adding-a-classname-dynamically-in-react-js-with-tailwind-css)
- [border-radius CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-radius)
- [CSS to TailwindCSS converter](https://transform.tools/css-to-tailwind)
- [5 Ways to Use Parallax In a React App (video)](https://youtu.be/P4exoiaFVj8?si=gCymlnPS0bYq62_l)
- [Implement a staggering movement (Challenge 5) – React](https://react.dev/learn/reusing-logic-with-custom-hooks#challenges)
- [How to make Parallax Backgrounds (Pixel Art Tutorial) (video) ](https://youtu.be/7_qw0tWR3yk?si=ScKGCq-m4y3vG8FX)
- [How to Animate in KRITA for Beginners! (video)](https://www.youtube.com/watch?v=oXMCmiT_wxA)

## mineweeper feats:

- [Creating a Minesweeper Map Generator in C++ (video)](https://www.youtube.com/watch?v=uqylRabVUTo)
- [How to count certain elements in an array? - javascript](https://stackoverflow.com/questions/6120931/how-to-count-certain-elements-in-array)
- [Capture Right Click in React](https://jaketrent.com/post/capture-right-click-react/)
- [Disable ContextMenu in ReactJS - Stack Overflow](https://stackoverflow.com/questions/53810524/disable-contextmenu-in-reactjs)
- [Detect both left and right mouse click at the same time - Stack Overflow](https://stackoverflow.com/questions/3209217/detect-both-left-and-right-mouse-click-at-the-same-time)
- [onmousedown Event](https://www.w3schools.com/jsref/event_onmousedown.asp)
- [How to get names of enum entries? - StackOverflow](https://stackoverflow.com/a/46652758)


## others:

- [Window: setInterval() method - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval#example_2_alternating_two_colors)
- [javascript - TypeScript - what type is setInterval - Stack Overflow](https://stackoverflow.com/questions/51376589/typescript-what-type-is-setinterval)
- [Nullish coalescing operator (??) - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
- [Nullish coalescing assignment (??=) - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)
- [Optional chaining (?.) - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [useEffect – React](https://react.dev/reference/react/useEffect#reference)
- [useState - Updating state based on the previous state – React](https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state)