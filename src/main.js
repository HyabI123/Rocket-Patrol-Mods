//First and Last name: Hyab Isayas
// test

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

