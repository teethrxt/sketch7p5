// SKETCH 7 
//click the canvas to activate microphone
//canvas is streatched on purpose 
//star reacts to noise!

let video;
let mic;
let star;
let soundLevel = 0;
let starSize = 50;
let inverted = false;

function preload() {
  star = loadImage('star5.png');
}

function setup() {
  createCanvas(600, 600);

  // WEBCAM
  video = createCapture(VIDEO);
  video.size(600, 600);
  video.hide();

  // MICROPHONE
  mic = new p5.AudioIn();
}

function draw() {
  // Show webcam
  image(video, 0, 0, 600, 600);
  filter(GRAY);
 
  if (inverted) {
  filter(INVERT);
}

  soundLevel = mic.getLevel();

  // star reaction to sound
  starSize = 500 + soundLevel * 10000;

  // push saves the current drawing settings
  push();
 
  // star centering
  imageMode(CENTER);
  image(
    star,
    width / 2,
    height / 2,
    starSize,
    starSize
  );

  // pop restores the drawing settings so the webcam isnt affected
  pop();
}

// mouse press function for microphone
function mousePressed() {
  // activates the browsers audio system
  userStartAudio();
  mic.start();
}

// press space to switch the webcam colors
function keyPressed() {
  if (key === ' ') {
    inverted = !inverted;
  }
}