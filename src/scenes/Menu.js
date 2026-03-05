class Menu extends Phaser.Scene  //creates a class called "Menu" which extends Phaser's predefined Scene object
{
    constructor() {
      super("menuScene")
    }
    
    preload() 
    {
      // load spritesheets for explosions
      this.load.spritesheet('explosion', './assets/explosion.png', 
        {
        frameWidth: 64,
        frameHeight: 32,
        startFrame: 0,
        endFrame: 9
        }
        )

      this.load.spritesheet('explosion1', './assets/explosion_1.png', 
        { 
          frameWidth: 32, 
          frameHeight: 32, 
          startFrame: 0, 
          endFrame: 8 
        }
        )

      this.load.spritesheet('explosion2', './assets/explosion_2.png', 
        { 
          frameWidth: 32, 
          frameHeight: 32, 
          startFrame: 0, 
          endFrame: 8 
        }
        )

      this.load.spritesheet('explosion3', './assets/explosion_3.png', 
        { 
          frameWidth: 32, 
          frameHeight: 32, 
          startFrame: 0, 
          endFrame: 8 
        }
        )

      this.load.spritesheet('explosion4', './assets/explosion_4.png', 
        { 
          frameWidth: 32, 
          frameHeight: 
          32, startFrame: 0, 
          endFrame: 8 
        }
        )


        // load images/tile sprites
        this.load.image('rocket', './assets/rocket.png')
        this.load.image('spaceship', './assets/spaceship.png')
        this.load.image('starfield', './assets/starfield.png')
        this.load.image('tord', './assets/tord.png')


        // load audio (includes 4 sound effects)
        this.load.audio('sfx-select', './assets/sfx-select.wav')
        this.load.audio('sfx-explosion', './assets/sfx-explosion.wav') //orginal explosion audio

        // the 4 new audios i found
        this.load.audio('sfx-explosion1', './assets/explosion_sound1.mp3')
        this.load.audio('sfx-explosion2', './assets/explosion_sound2.mp3')
        this.load.audio('sfx-explosion3', './assets/explosion_sound3.mp3')
        this.load.audio('sfx-explosion4', './assets/explosion_sound4.mp3')

        this.load.audio('sfx-shot', './assets/sfx-shot.wav')


        //load background audio, credit for music: this.load.audio('bgMusic', './assets/yakastreams-retro-gaming-271301.mp3')

        this.load.audio('bgMusic', './assets/yakastreams-retro-gaming-271301.mp3')

      }

    create() {
      // animation configuration
      this.anims.create
      ({
        key: 'explode',
        frames: this.anims.generateFrameNumbers('explosion', { start: 0, end: 9, first: 0}),
        frameRate: 30
      })

      this.anims.create
      ({ 
        key: 'explode1', 
        frames: this.anims.generateFrameNumbers('explosion1', { start: 0, end: 8 }), 
        frameRate: 30 
      })
      
      this.anims.create
      ({ 
        key: 'explode2', 
        frames: this.anims.generateFrameNumbers('explosion2', { start: 8, end: 0 }), 
        frameRate: 30 
      })

      this.anims.create
      ({ 
        key: 'explode3', 
        frames: this.anims.generateFrameNumbers('explosion3', { start: 0, end: 8 }), 
        frameRate: 30 
      })

      this.anims.create
      ({ 
        key: 'explode4', 
        frames: this.anims.generateFrameNumbers('explosion4', { start: 0, end: 8 }), 
        frameRate: 30 
      })

      let menuConfig = 
      {
        fontFamily: 'Courier',
        fontSize: '28px',
        backgroundColor: '#F3B141',
        color: '#843605',
        align: 'right', 
        padding:
        {
          top: 5,
          bottom: 5,
        },
        fixedWidth: 0
      }

      this.add.text(game.config.width/2, game.config.height/2 - borderUISize - borderPadding, 'ROCKET PATROL', menuConfig).setOrigin(0.5)
      this.add.text(game.config.width/2, game.config.height/2, 'Use arrows to move and (F) to fire', menuConfig).setOrigin(0.5)
      menuConfig.backgroundColor = '#00ff00'
      menuConfig.color = "#000"
      this.add.text(game.config.width/2, game.config.height/2 + borderUISize + borderPadding, 'Press <- for Novice or -> for Expert', menuConfig).setOrigin(0.5)

      // define keys
      keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT)
      keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT)

    }

    update() {
      if (Phaser.Input.Keyboard.JustDown(keyLEFT)) {
        // easy mode
        game.settings = {
          spaceshipSpeed: 3,
          fastShipSpeed: 6, //this is the speed for the fastShip in easy mode
          gameTimer: 60000,
        }
        this.sound.play('sfx-select')
        this.scene.start('playScene')    
      }
      if (Phaser.Input.Keyboard.JustDown(keyRIGHT)) {
        // hard mode
        game.settings = {
          spaceshipSpeed: 4,
          fastShipSpeed: 8, //this is the speed for the fastShip in hard mode
          gameTimer: 45000    
        }
        this.sound.play('sfx-select')
        this.scene.start('playScene')    
      }
    }


  }
