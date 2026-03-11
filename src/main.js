//First and Last name: Hyab Isayas
//Title: Rocket Patrol: The final reach
//Hours: 12
//Mods I chose: 
/*
Track a high score — 1 point

Add looping background music — 1 point

Create 4 new explosion sound effects and randomize — 3 points

Display time remaining — 3 points

New smaller, faster enemy spaceship worth more points — 5 points

- I also created 4 explosion sprites myself, which you can see in my assets folder on github. The reason I did this was because when looking at the points, my brain saw "Create 4 new explosions and randomize them" and completely didn't read the "sound effects". I was wondering if this could count as an S-Tier mod and possibly be 5 points, if not, I don't mind it being changed to a different amount of points. 

*/

let config = {
    type: Phaser.AUTO,
    width: 640,
    height: 480,
    scene: [ Menu, Play ]
  }


let game = new Phaser.Game(config)

// reserve keyboard bindings for our keybindings
let keyFIRE, keyRESET, keyLEFT, keyRIGHT


// set UI sizes
let borderUISize = game.config.height / 15
let borderPadding = borderUISize / 3

// init. high score to be 0 at start of game
let highScore = 0

//init. bakground music
let bgMusic

