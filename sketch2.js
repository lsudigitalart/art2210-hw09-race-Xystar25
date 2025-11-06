let circleX;
let rectX;
let triX;
let finishLine;
let raceOver = false;

function setup() {
  createCanvas(500, 500);
  startRace();
}

function draw() {
  background(120);
  
  // Finish line
  stroke(0);
  fill(200, 20, 100)
  line(finishLine, 0, finishLine, height);
  noStroke();
  textSize(30);
  text("Finish", finishLine - 100, 30);
  
  // Racers
  fill(200, 0, 200);
  ellipse(circleX, 100, 40, 40);
  
  fill(220, 0, 220);
  rect(rectX - 20, 150, 40, 40);
  
  fill(245, 200, 245);
  triangle(triX - 20, 240, triX + 20, 240, triX, 200);
  
  if (!raceOver) {
    circleX += random(1, 4);
    rectX += random(1, 4);
    triX += random(1, 4);
    
    if (circleX >= finishLine || rectX >= finishLine || triX >= finishLine) {
      raceOver = true;
      showWinner();
    }
  }
}

function showWinner() {
  fill(0);
  textSize(24);
  textAlign(CENTER);
  text("Click to restart", width / 2, height / 2);
}

function startRace() {
  circleX = 0;
  rectX = 0;
  triX = 0;
  finishLine = width - 50;
  raceOver = false;
}

function mousePressed() {
  startRace();
}