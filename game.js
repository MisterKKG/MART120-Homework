 var x = 20;
 var y = 20;
 var diameter = 20;
 var placedCircles = [];
 var triangleX = 320;
 var triangleY = 320;
 var gameWon = false;

 function setup() 
{
    createCanvas(400, 400);
}
function draw()
{
    // Use the WASD keys to move the circle
    if (!gameWon)
    {
        if (keyIsDown(68)) x += 3;
        if (keyIsDown(65)) x -= 3;
        if (keyIsDown(87)) y -= 3;
        if (keyIsDown(83)) y += 3;
    }

    background(0, 180, 0);
    fill(128, 0, 128);
    circle(x, y, diameter);

    //wall obsticles
    fill(0);
    rect(0,240,275,20);
    rect(100,300,300,20);
    rect(100,180,300,20);
    rect(0,120,275,20);
    rect(100,60,10,10);
    rect(140,20,10,10);
    rect(150,80,10,10);
    rect(210,60,10,10);

    //border walls
    rect(0,0,400,5);
    rect(0,0,5,400);
    rect(0,395,350,5);
    rect(395,0,5,400);

    //place a circle
    fill(0, 255, 0);
    for (var i = 0; i < placedCircles.length; i++)
    {
        circle(placedCircles[i].x, placedCircles[i].y, diameter);
    }
    circle(mouseX, mouseY, diameter);

    //Moving "Enemy"
    fill(255, 0, 0);
    triangle(triangleX, triangleY, triangleX, triangleY + 30, triangleX + 30, triangleY + 30);
    triangleX -= 1.5;
    triangleY += 1.5;
    if (triangleX <= 5) triangleX = width - 35;
    else if (triangleX + 30 >= width - 5) triangleX = 5;
    if (triangleY <= 5) triangleY = height - 35;
    else if (triangleY + 30 >= height - 5) triangleY = 5;

    //exit message
    textSize(16);
    text("EXIT", width - 50, height - 35);

    // Lock the player after touching the exit area in the lower-right corner.
    if (dist(x, y, width - 25, height - 25) <= diameter / 2 + 25)
    {
        gameWon = true;
    }

    if (gameWon)
    {
        fill(255);
        noStroke();
        textSize(26);
        text("You Win!", width / 2 - 50, height / 2 - 50);
    }
}

function mousePressed()
{
    if (placedCircles.length === 0)
    {
        placedCircles.push({ x: mouseX, y: mouseY });
    }
}