function setup() {
  createCanvas(windowWidth, windowHeight);
  
  y = 1;
  changeDirection = false;
  speed = 200; 
  
}

function draw() {
  
  
  background(69, 41, 24);
  
  //sky color
  fill(300,100,100);
  
  //ground brown
  fill(179, 242, 255); 
  rect(0,0, width, height/3);
  
  //first set of lines
  line(0,windowHeight/2,100,300);
  line(100,300, 200, 300);
  line(200,300, 290, 390);
  line(290,390,450,300);
  line(450,300, 600, 375);
  line(600, 375, 800, 550);
    
  stroke (235, 219, 80);
  
  fill(137, 171, 165);
  ellipse(y,50,50);
  
	if(y>width){
		changeDirection=true}
	
	else if (y<=0){
		changeDirection=false}
	
	
	if (y>=0 && changeDirection == false){
		y=y+1}
	
	else if(changeDirection == true){
		y=y-1}
  
  
	 fill(137, 171, 165);
  ellipse(y,120,50);
  
  
	if(y>width){
		changeDirection=true}
	
	else if (y<=0){
		changeDirection=false}
	
	
	if (y>=0 && changeDirection == false){
		y=y+1}
	
	else if(changeDirection == true){
		y=y-1}
  
   fill(137, 171, 165);
  ellipse(y,190,50);
  
  
	if(y>width){
		changeDirection=true}
	
	else if (y<=0){
		changeDirection=false}
	
	
	if (y>=0 && changeDirection == false){
		y=y+1}
	
	else if(changeDirection == true){
		y=y-1}
  
	
  
  //the time 
  let Day = day ();
  let Month = month();
  let Year = year();
  let Hour = hour();
  let Minute = minute();
  let Second = second();
  
  //display
  textSize (100);
 // text ([Month], 300, 600);
 // text ([Day], 350, 600)
 // text ([Year], 400, 600);
  
  text ([Hour], 100, 700);
  text ([Minute], 250, 700);
  text ([Second], 400, 700);
  
let yPosSec = map(second(), 0,59,0,height/3-50);
let yPosMin = map(minute(), 0, 59,0, height/3-50);
let yPosHou = map(hour(), 0, 23, 0, height/3-50);
  
  //movement spheres
   fill (255, 246, 204);
  
   if (second() > 30) {
    fill (189, 136, 96);//Yellow
  } else {
    fill (255, 246, 204);//brown
  }
  
 if (second() > 20) {
    fill (189, 136, 96);//Yellow
  } else {
    fill (255, 246, 204);//brown
  }
  

  ellipse (520, yPosSec, 100);
  
  
  
  
  
  fill (255, 246, 204);
  
   if (minute() > 30) {
      } else {
    fill (136, 184, 168); //Green   
   }
  
  ellipse (330, yPosMin, 100);
     
     
     
     
     fill (191, 115, 138);//dark pink
  
   if (hour() > 10) {
      } else {
    fill (220, 171, 222);//light pink
  
   }
  ellipse (125, yPosHou, 100);
  
  
}