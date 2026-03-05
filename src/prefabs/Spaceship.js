// Spaceship prefab
class Spaceship extends Phaser.GameObjects.Sprite 
{
    constructor(scene, x, y, texture, frame, pointValue) 
    {
      super(scene, x, y, texture, frame)
      scene.add.existing(this)
      this.points = pointValue 
      this.moveSpeed = game.settings.spaceshipSpeed
    }

    update()
    {
        //if the ship isnt active, dont return nothing (or similarly, stop running the rest of the update function)
        if(!this.active) return
    
        //move spaceship left
        this.x -= this.moveSpeed
    
        //wrap from left to right edge
        if (this.x <= 0 - this.width)
        {
            this.x = game.config.width
        }
    
    }

    reset()
    {
        this.x = game.config.width
    }

  }