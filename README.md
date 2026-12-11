# Game Notes

**[Visit the live site](https://iberian-inquisitor.github.io/si539-final-project/)**

A personal site by Jiahuan Liang, a student at the University of Michigan School of Information. It is a wall of eight two-sided cards about indie games I played. The front of each card is how the game felt to play, and the back is how it was designed.

![The Game Notes home page: a page title, a short introduction, and a grid of game cards with cover art](images/preview.jpg)

## Features

- **Cards built from data.** JavaScript reads one list of games and builds every card from one template.
- **Card flip.** A CSS 3D transform turns the card, and JavaScript keeps track of which side is showing. You can flip one card or all of them.
- **Color sweep.** Titles fill with color from left to right on hover, using only CSS.
- **Responsive layout.** CSS Grid fits as many columns as the screen allows, and a media query adjusts the sizes for phones.
- **Accessible.** The site works with a keyboard alone, tells screen readers which side of a card is showing, and turns off animation for people who prefer reduced motion.

## Pages

| Page | What is on it |
| --- | --- |
| [Game Notes](https://iberian-inquisitor.github.io/si539-final-project/) | The card wall, and the home page |
| [About Me](https://iberian-inquisitor.github.io/si539-final-project/about.html) | Who I am, how to contact me, and how to read a card |
| [Portfolio](https://iberian-inquisitor.github.io/si539-final-project/portfolio.html) | Case studies, in progress |

## Files

```
index.html        Game Notes page
about.html        About page
portfolio.html    Portfolio page
css/style.css     Layout, colors, and animation
js/games.js       The list of games
js/main.js        Builds the cards and flips them
images/           Game covers and site icons
```

## How to add a game

Put a cover image in `images/covers/`, then add one entry to the list in `js/games.js`:

```js
{
  title: "Game title",
  cover: "images/covers/game-title.jpg",
  tags: "Genre · Genre",
  hook: "One line about how it felt to play.",
  notes: ["A system I noticed.", "Another system I noticed."],
  learn: "One idea for my own designs."
}
```

The new card appears on the page by itself. There is no HTML to change.

## Run it locally

Download this repository and open `index.html` in a browser. It is plain HTML, CSS, and JavaScript, so there is nothing to install.

## Credits

Game titles and cover art belong to their publishers. The fonts are Lexend and JetBrains Mono, from Google Fonts.
