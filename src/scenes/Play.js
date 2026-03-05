class Play extends Phaser.Scene  
{
    constructor() {
      super("playScene")
    }
    



    create() {
    //setOrigin moves the sprite’s origin to the top center of the sprite
    this.starfield = this.add.tileSprite(0, 0, 640, 480, 'starfield').setOrigin(0, 0) 

      // green UI background
        this.add.rectangle(0, borderUISize + borderPadding, game.config.width, borderUISize * 2, 0x00FF00).setOrigin(0, 0)

        // white borders
        this.add.rectangle(0, 0, game.config.width, borderUISize, 0xFFFFFF).setOrigin(0, 0)
        this.add.rectangle(0, game.config.height - borderUISize, game.config.width, borderUISize, 0xFFFFFF).setOrigin(0, 0)
        this.add.rectangle(0, 0, borderUISize, game.config.height, 0xFFFFFF).setOrigin(0, 0);
        this.add.rectangle(game.config.width - borderUISize, 0, borderUISize, game.config.height, 0xFFFFFF).setOrigin(0, 0)

        // add rocket (p1)
        this.p1Rocket = new Rocket(this, game.config.width/2, game.config.height - borderUISize - borderPadding, 'rocket').setOrigin(0.5, 0)

        // add spaceships (x3)
        this.ship01 = new Spaceship(this, game.config.width + borderUISize*6, borderUISize*4, 'spaceship', 0, 30).setOrigin(0, 0)
        this.ship02 = new Spaceship(this, game.config.width + borderUISize*3, borderUISize*5 + borderPadding*2, 'spaceship', 0, 20).setOrigin(0,0)
        this.ship03 = new Spaceship(this, game.config.width, borderUISize*6 + borderPadding*4, 'spaceship', 0, 10).setOrigin(0,0)

        //adding custom ship
        this.ship04 = new Spaceship(this, game.config.width, borderUISize*7 + borderPadding*4, 'tord', 0, 50).setOrigin(0, 0)
        this.ship04.moveSpeed = game.settings.fastShipSpeed
        this.ship04.setScale(1)

        
        // define keys
        keyFIRE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F)
        keyRESET = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R)
        keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT)
        keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT)

        // if background music is not playing
        if (!bgMusic || !bgMusic.isPlaying)
          {
            //add background music and make the volume NOT LOUD (learned the hard way)
            bgMusic = this.sound.add('bgMusic')
            bgMusic.play({loop: true, volume: 0.99})
          }  

        // initialize score
        this.p1Score = 0

        // display score
        let scoreConfig = {
          fontFamily: 'Courier',
          fontSize: '28px',
          backgroundColor: '#F3B141',
          color: '#843605',
          align: 'right',
          padding: {
            top: 5,
            bottom: 5,
          },
          fixedWidth: 100
        }
        this.scoreLeft = this.add.text(borderUISize + borderPadding, borderUISize + borderPadding*2, this.p1Score, scoreConfig)

        //changing the width of scoreConfig so text isn't clipped
        scoreConfig.fixedWidth = 0

        // Adding the high score display:
        this.scoreRight = this.add.text(game.config.width - borderUISize - borderPadding, borderUISize + borderPadding*2, 'High Score: ' + highScore, scoreConfig).setOrigin(1, 0)

        // init var for the time left 
        this.timeLeft = Math.floor(game.settings.gameTimer / 1000)
        //the text for time left
        this.timerText = this.add.text(game.config.width - borderUISize - borderPadding, game.config.height - borderUISize - borderPadding, 'Time: ' + this.timeLeft, scoreConfig).setOrigin(1, 1)

        //adding an event for the time left and adding a delay, sources: https://docs.phaser.io/phaser/concepts/time and https://phaser.discourse.group/t/countdown-timer/2471 
        this.timerEvent = this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.timeLeft--
                if(this.timeLeft <= 0) { this.timeLeft = 0 }
                this.timerText.text = 'Time: ' + this.timeLeft
            },
            loop: true
        })


        // GAME OVER flag
        this.gameOver = false

        // 60-second play clock
        scoreConfig.fixedWidth = 0
        this.clock = this.time.delayedCall(game.settings.gameTimer, () => {
            this.add.text(game.config.width/2, game.config.height/2, 'GAME OVER', scoreConfig).setOrigin(0.5)
            this.add.text(game.config.width/2, game.config.height/2 + 64, 'Press (R) to Restart or ← for Menu', scoreConfig).setOrigin(0.5)

            //once the clock is over, make the time = 0
            this.timeLeft = 0
            this.timerText.text = 'Time: 0'

            this.gameOver = true
        }, null, this)

    }

    update() //update method runs every frame
    {
        // check key input for restart
        if(this.gameOver && Phaser.Input.Keyboard.JustDown(keyRESET)) 
        {
          this.scene.restart()
        }

        if (this.gameOver && Phaser.Input.Keyboard.JustDown(keyLEFT)) 
        {
          this.scene.start("menuScene")
        }

        //this makes the sprite move 4 horizontal pixels every framE
        this.starfield.tilePositionX -= 4

        if(!this.gameOver) 
          {               
          this.p1Rocket.update()         // update rocket sprite
          this.ship01.update()           // update spaceships (x3)
          this.ship02.update()
          this.ship03.update()
          this.ship04.update() //custom ship
      } 


        // check collisions
        if(this.checkCollision(this.p1Rocket, this.ship03)) 
        {
          this.p1Rocket.reset()
          this.shipExplode(this.ship03)   
        }

        if (this.checkCollision(this.p1Rocket, this.ship02)) 
        {
          this.p1Rocket.reset()
          this.shipExplode(this.ship02)
        }

        if (this.checkCollision(this.p1Rocket, this.ship01)) 
        {
          this.p1Rocket.reset()
          this.shipExplode(this.ship01)
        }

        if(this.ship04.active && this.checkCollision(this.p1Rocket, this.ship04))     {
          this.p1Rocket.reset()
          this.shipExplode(this.ship04)
          // 5 second respawn delay, source: https://forum.malighting.com/forum/thread/68812-phaser-delay/ https://forum.malighting.com/forum/thread/68812-phaser-delay/ https://docs.phaser.io/phaser/concepts/time

          this.time.delayedCall(5000, () => {
              this.ship04.reset()
              this.ship04.alpha = 1
              this.ship04.active = true
          })
      }

    }

    checkCollision(rocket, ship) {
      // simple AABB checking
      if (rocket.x < ship.x + ship.width && 
        rocket.x + rocket.width > ship.x && 
        rocket.y < ship.y + ship.height &&
        rocket.height + rocket.y > ship. y) {
        return true
      } 
      else 
      {
        return false
      }
    }
    
    shipExplode(ship) {
      // temporarily hide ship
      ship.alpha = 0
  
      if(ship === this.ship04)
      {
        ship.active = false
      }

      // pick a random explosion (0 = original, 1-4 = new ones)
      let pick = Phaser.Math.Between(0, 4)
      
      //init. variables for the explosion texture and key
      let explodeKey, boomTexture
  

      //if the number is 0, do normal explosion, else, do a random one
      if(pick === 0) {
          explodeKey = 'explode'
          boomTexture = 'explosion'
      } else {
          explodeKey = 'explode' + pick
          boomTexture = 'explosion' + pick
      }
  
      // create explosion sprite at ship's position
      let boom = this.add.sprite(ship.x, ship.y, boomTexture).setOrigin(0, 0)

      //accidently made my custom explosions too small, so i added this if statement.
      //if the random pick is not 0, set the scale of the explosion by 2 (trying to match the size of the original)
      if(pick !== 0)
        { 
          boom.setScale(2)
        }     
      boom.anims.play(explodeKey)            // play explode animation
      boom.on('animationcomplete', () => {   // callback after animation completes
        if(ship !== this.ship04) 
          {         
            ship.reset()                   
            ship.alpha = 1                 
        }
        // remove explosion sprite
        boom.destroy()                     
    })
  
      // score add and text update, also updates high score for player points if previous score is beaten
      this.p1Score += ship.points
      this.scoreLeft.text = this.p1Score
  
      // old code for 1 sound effect: this.sound.play('sfx-explosion')
  
      let soundPick = Phaser.Math.Between(0, 4)
      //if the sound is 0, play original audio
      if(soundPick === 0) 
        {
          this.sound.play('sfx-explosion')
        } 
        else //if not 0, play a random sound effect
        {
          this.sound.play('sfx-explosion' + soundPick)
        }

      // if the players current score is greater than their highscore
      if(this.p1Score > highScore)
      {
          // change the highscore to the players high score
          highScore = this.p1Score
          this.scoreRight.text = 'High Score: ' + highScore
      }
  }

  }
