function setup() {
  let canvas = createCanvas(600, 400);
    canvas.parent("mysketch");
  background(10);
}

function draw() {
  background(10, 10, 30);

  // Neon glow
  noStroke();
  fill(0, 255, 255, 40);
  ellipse(200, 250, 200, 300);
  fill(255, 0, 255, 40);
  ellipse(400, 250, 200, 300);

  // DANCER 1 (left)
  stroke(0, 255, 255);
  strokeWeight(6);
  noFill();

  // head
  ellipse(200, 150, 40);

  // body
  line(200, 170, 200, 250);

  // arms dancing
  let armMove = sin(frameCount * 0.1) * 20;
  line(200, 190, 160 - armMove, 220);
  line(200, 190, 240 + armMove, 220);

  // legs
  line(200, 250, 180, 320);
  line(200, 250, 220, 320);


  //DANCER 2 (right) 
  stroke(255, 0, 255);

  // head
  ellipse(400, 150, 40);

  // body
  line(400, 170, 400, 250);

  // arms
  line(400, 190, 360 + armMove, 220);
  line(400, 190, 440 - armMove, 220);

  // legs
  line(400, 250, 380, 320);
  line(400, 250, 420, 320);

}