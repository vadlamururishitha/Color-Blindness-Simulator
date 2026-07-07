const upload=document.getElementById("upload");

const original=document.getElementById("original");

const canvas=document.getElementById("canvas");

const ctx=canvas.getContext("2d");

const mode=document.getElementById("mode");

let img=new Image();

upload.addEventListener("change",e=>{

const file=e.target.files[0];

const reader=new FileReader();

reader.onload=function(event){

img.src=event.target.result;

original.src=event.target.result;

}

reader.readAsDataURL(file);

});

img.onload=function(){

draw();

}

mode.addEventListener("change",draw);

function draw(){

canvas.width=img.width;

canvas.height=img.height;

ctx.drawImage(img,0,0);

let imageData=ctx.getImageData(0,0,canvas.width,canvas.height);

let data=imageData.data;

for(let i=0;i<data.length;i+=4){

let r=data[i];

let g=data[i+1];

let b=data[i+2];

switch(mode.value){

case "protanopia":

data[i]=0.567*r+0.433*g;

data[i+1]=0.558*r+0.442*g;

data[i+2]=0.242*g+0.758*b;

break;

case "deuteranopia":

data[i]=0.625*r+0.375*g;

data[i+1]=0.70*r+0.30*g;

data[i+2]=0.30*g+0.70*b;

break;

case "tritanopia":

data[i]=0.95*r+0.05*g;

data[i+1]=0.433*g+0.567*b;

data[i+2]=0.475*g+0.525*b;

break;

case "achromatopsia":

let gray=0.299*r+0.587*g+0.114*b;

data[i]=gray;

data[i+1]=gray;

data[i+2]=gray;

break;

default:

break;

}

}

ctx.putImageData(imageData,0,0);

}