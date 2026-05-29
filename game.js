let player;

function setup() {
  createCanvas(800, 600);
  player = new Player();
}

function draw() {
  background(0); // Black background
  player.show();
  player.move();
}

class Player {
  constructor() {
    this.x = 50;
    this.y = height / 2;
    this.speed = 3;
  }

  show() {
    fill(255); // White color for the player
    ellipse(this.x, this.y, 20, 20); // Draw a circle
  }

  move() {
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.speed;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.speed;
    }
     if (keyIsDown(UP_ARROW)) {
      this.y -= this.speed;
    }
    if (keyIsDown(DOWN_ARROW)) {
      this.y += this.speed;
    }
  }
}