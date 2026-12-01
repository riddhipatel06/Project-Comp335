export default class Player {
  WALK_ANIMATION_TIMER = 200;
  walkAnimationTimer = this.WALK_ANIMATION_TIMER;
  dinoRunImages = [];
  

  CROUCH_ANIMATION_TIMER = 150;
  crouchAnimationTimer = this.CROUCH_ANIMATION_TIMER;
  dinoCrouchImages = [];
  crouchPressed = false;
  isCrouching = false;
  crouchFrame = 0;

  standingHeight = 0;
  crouchHeight = 0;

  jumpPressed = false;
  jumpInProgress = false;
  falling = false;
  JUMP_SPEED = 0.6;
  GRAVITY = 0.4;

  constructor(ctx, width, height, minJumpHeight, maxJumpHeight, scaleRatio) {
    this.ctx = ctx;
    this.canvas = ctx.canvas;
    this.width = width;
    this.height = height;
    this.standingHeight = height;
    this.standingWidth = width;
    this.crouchHeight = height * 0.65;
    this.crouchWidth = width * 1.35;
    this.minJumpHeight = minJumpHeight;
    this.maxJumpHeight = maxJumpHeight;
    this.scaleRatio = scaleRatio;

    this.x = 10 * scaleRatio;
    this.y = this.canvas.height - this.height - 1.5 * scaleRatio;
    this.yStandingPosition = this.y;

    this.standingStillImage = new Image();
    this.standingStillImage.src = "images/standing_still.png";
    this.image = this.standingStillImage;

    const dinoRunImage1 = new Image();
    dinoRunImage1.src = "images/dino_run1.png";

    const dinoRunImage2 = new Image();
    dinoRunImage2.src = "images/dino_run2.png";

    const dinoCrouchImage1 = new Image();
    dinoCrouchImage1.src = "images/dino_crouch1.png";

    const dinoCrouchImage2 = new Image();
    dinoCrouchImage2.src = "images/dino_crouch2.png";

    this.dinoRunImages.push(dinoRunImage1);
    this.dinoRunImages.push(dinoRunImage2);

    this.dinoCrouchImages.push(dinoCrouchImage1);
    this.dinoCrouchImages.push(dinoCrouchImage2);

    //keyboard
    window.removeEventListener("keydown", this.keydown);
    window.removeEventListener("keyup", this.keyup);

    window.addEventListener("keydown", this.keydown);
    window.addEventListener("keyup", this.keyup);

    //touch
    window.removeEventListener("touchstart", this.touchstart);
    window.removeEventListener("touchend", this.touchend);

    window.addEventListener("touchstart", this.touchstart);
    window.addEventListener("touchend", this.touchend);
  }

  touchstart = () => {
    this.jumpPressed = true;
  };

  touchend = () => {
    this.jumpPressed = false;
  };

  keydown = (event) => {
    if (event.code === "Space" || event.code === "ArrowUp") {
      event.preventDefault();

      if(!this.crouchPressed) {
        this.jumpPressed = true;
      }
    }

    if(event.code == "ArrowDown") {
      event.preventDefault();
      this.crouchPressed = true;
      this.jumpPressed = false;
    }
  };


  keyup = (event) => {
    if (event.code === "Space" || event.code === "ArrowUp") {
      this.jumpPressed = false;
    }

    if (event.code === "ArrowDown") {
      this.crouchPressed = false;
    }
  };

  update(gameSpeed, frameTimeDelta) {
    this.isCrouching = this.crouchPressed && !this.jumpInProgress;

    if (this.isCrouching) {
      this.height = this.crouchHeight;

      this.y = this.yStandingPosition + this.standingHeight - this.crouchHeight;
      this.crouchAnimationTimer -= frameTimeDelta * gameSpeed;

      if (this.crouchAnimationTimer <= 0) {
        this.crouchFrame = (this.crouchFrame + 1) % 2;
        this.crouchAnimationTimer = this.CROUCH_ANIMATION_TIMER;
      }
      
      return;
    }
    this.width = this.standingWidth;
    this.height = this.standingHeight;
    

    if(!this.jumpInProgress) {
      this.y = this.yStandingPosition;
    }
    
    this.run(gameSpeed, frameTimeDelta);

    
    if (this.jumpInProgress) {
      this.image = this.standingStillImage;
    }

    this.jump(frameTimeDelta);
  }

  jump(frameTimeDelta) {
    if (this.jumpPressed) {
      this.jumpInProgress = true;
    }

    if (this.jumpInProgress && !this.falling) {
      if (
        this.y > this.canvas.height - this.minJumpHeight ||
        (this.y > this.canvas.height - this.maxJumpHeight && this.jumpPressed)
      ) {
        this.y -= this.JUMP_SPEED * frameTimeDelta * this.scaleRatio;
      } else {
        this.falling = true;
      }
    } else {
      if (this.y < this.yStandingPosition) {
        this.y += this.GRAVITY * frameTimeDelta * this.scaleRatio;
        if (this.y + this.height > this.canvas.height) {
          this.y = this.yStandingPosition;
        }
      } else {
        this.falling = false;
        this.jumpInProgress = false;
      }
    }
  }

  run(gameSpeed, frameTimeDelta) {
    if (this.walkAnimationTimer <= 0) {
      if (this.image === this.dinoRunImages[0]) {
        this.image = this.dinoRunImages[1];
      } else {
        this.image = this.dinoRunImages[0];
      }
      this.walkAnimationTimer = this.WALK_ANIMATION_TIMER;
    }
    this.walkAnimationTimer -= frameTimeDelta * gameSpeed;
  }

  draw() {
  if (this.isCrouching) {
    const crouchImage = this.dinoCrouchImages[this.crouchFrame];

    if (crouchImage.complete && crouchImage.naturalWidth > 0) {
      this.ctx.drawImage(crouchImage, this.x, this.y, this.width, this.height
      );
    }

    return;
  }

  this.ctx.drawImage(this.image, this.x, this.y, this.width, this.height
  );
}
}
