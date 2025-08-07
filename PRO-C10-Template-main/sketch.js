//just like the trex game make a backround that is sea
//make ship in  the middle
//type there make ship move with all arrow keys
//make backround move and repaet its stelf

var ship,shipImg
var sea,seaImg

function preload(){
  shipImg=loadAnimation("ship-1.png","ship-2.png");
  seaImg=loadImage("sea.png");
}

function setup(){
createCanvas(600,600);

sea=createSprite(300,175);
sea.addImage(seaImg);
sea.velocityX=-5;

ship=createSprite(100,160);
ship.addAnimation("shiprun",shipImg);
ship.scale=0.4
}

 function draw(){
  if(keyDown("up")){
  ship.velocityY=-5
  }

  if(keyDown("down")){
    ship.velocityY=5
    }

    if(keyDown("right")){
      ship.velocityX=5
      }

      if(keyDown("left")){
        ship.velocityX=-5
        }

        console.log(sea.x);
        if(sea.x<0){
          sea.x=sea.width/2;
        }
  
 drawSprites();
 }