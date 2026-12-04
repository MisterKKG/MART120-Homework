function setup() 
{
  createCanvas(400,500);
}
function draw()
{
  background(220);
  fill(65);
  rect(140, 190, 135, 350);
  fill(139, 69, 19);
  rect(165, 200, 75, 330);
  fill(65);
  ellipse(130, 315, 90, 240);
  ellipse(275, 315, 90, 240);
  push();
  translate(130, 400);
  rotate(-PI / 12);
  ellipse(0, 0, 75, 150);
  pop();
  push();
  translate(255, 415);
  rotate(PI / 4);
  ellipse(0, 0, 75, 150);
  pop();
  fill(255, 220, 177);
  ellipse(195, 475, 50, 50);
  ellipse(155, 465, 50, 50);
  fill(255);
  push();
  translate(205, 125);
  rotate(-PI / 12);
  ellipse(0, 0, 105, 125);
  pop();
  fill(255, 220, 177);
  ellipse(205, 175, 60, 75);
  ellipse(205, 128, 105, 105);
  fill(0);
  stroke(0);
  push();
  translate(200, 102);
  rotate(-PI / 12);
  line(-45, 0, 45, 0);
  pop();
  fill(0);
  push();
  translate(178, 112);
  rotate(-PI / 12);
  ellipse(0, 0, 40, 20);
  ellipse(45, 0, 40, 20);
  pop();
  fill(255);
  ellipse(225, 115, 18, 10);
  fill(0, 100, 255);
  ellipse(225, 115, 5, 5);
  noFill();
  stroke(192);
  arc(202.5, 200, 75, 30, 0, PI);
  line(202.5, 215, 202.5, 235);
  line(195, 225, 210, 225);
  stroke(0);
}
