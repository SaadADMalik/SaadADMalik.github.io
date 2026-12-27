// Render silent product walkthroughs using fictional records.
// npm install --no-save @napi-rs/canvas @ffmpeg-installer/ffmpeg
// node scripts/demos/walkthrough.cjs
const { createCanvas } = require("@napi-rs/canvas");
const { spawn } = require("node:child_process");
const { writeFileSync } = require("node:fs");
const { once } = require("node:events");
const { resolve } = require("node:path");
const ffmpeg = process.env.FFMPEG_PATH || require("@ffmpeg-installer/ffmpeg").path;
const root = resolve(__dirname, "../../public");
const canvas = createCanvas(1280,720);
const c = canvas.getContext("2d");
const speed = 15;
const seconds = 12;
const ink = "#30141d";
const subtle = "#745454";
const cream = "#fff4db";
const light = "#e8cfaa";

function box(x,y,w,h,fill,r=0) {
  c.fillStyle=fill;
  c.beginPath();
  c.roundRect(x,y,w,h,r);
  c.fill();
}
function label(value,x,y,size=21,color=ink,weight=500) {
  c.fillStyle=color;
  c.font=weight+" "+size+"px Arial";
  c.fillText(value,x,y);
}
function disc(x,y,r,color) {
  c.fillStyle=color;
  c.beginPath();
  c.arc(x,y,r,0,Math.PI*2);
  c.fill();
}
function progress(t,start,duration=.55) {
  const v=Math.min(1,Math.max(0,(t-start)/duration));
  return 1-(1-v)**3;
}
function reveal(t,start,draw) {
  const fraction=progress(t,start);
  if (!fraction) return;
  c.save();
  c.globalAlpha=fraction;
  c.translate(0,18*(1-fraction));
  draw();
  c.restore();
}
function type(t,value,start) {
  return value.slice(0, Math.round(value.length * Math.max(0,Math.min(1,(t-start)/1.8))));
}

function psx(t) {
  const gold="#ffd89a", wine="#58142b", dim="#e7bdb4";
  box(0,0,1280,720,"#340c1b");
  label("PSX Desk",48,63,34,cream,700);
  ["Today","Stocks","Advisor","Demo account"].forEach((title,i)=>
    label(title,[362,480,608,758][i],60,21,i===0?gold:dim));
  label("SAMPLE  /  PKR",1044,57,18,gold);
  label("My watchlist",48,157,40,cream,700);
  label("30 days",478,153,21,dim);
  ["MEBL","HBL","LUCK","ENGROH","UBL"].forEach((ticker,i)=>{
    const y=190+i*95;
    box(48,y,505,81,i===0?"#852d46":wine,11);
    label(ticker,69,y+50,24,cream,650);
    label(["342.15","281.74","431.08","192.44","329.30"][i],420,y+50,23,cream);
    c.beginPath();
    for(let k=0;k<=80;k++) {
      const a=k*.08+i*4;
      c.lineTo(205+2.25*k,y+48-10*Math.sin(a*2.8)-3*Math.sin(a*8)-(.31-i%2*.46)*k);
    }
    c.lineWidth=2.6;
    c.strokeStyle=i%2?"#fb9a9d":gold;
    c.stroke();
  });
  box(582,122,647,535,wine,21);
  label("MEBL   /   Research brief",618,184,33,cream,700);
  label("Price trend    ·    Valuation    ·    Announcements",618,226,21,dim);
  box(618,252,570,2,"#98606a");
  reveal(t,.35,()=>{
    label("Bull case",618,304,24,gold,700);
    label("Earnings rose in the latest quarter.",618,347,25,cream);
  });
  reveal(t,2.5,()=>{
    label("Bear case",618,408,24,"#fb9a9d",700);
    label("Lower margins could offset that growth.",618,451,25,cream);
  });
  reveal(t,4.7,()=>{
    label("Evidence checked   /   2 sources",618,512,20,gold);
    box(618,548,575,77,t<8?gold:"#733046",10);
    label(t<8?"Review demo order   →":"Awaiting your approval",646,596,24,t<8?ink:gold,700);
  });
  reveal(t,8,()=>{
    box(48,190,505,462,"#681731",14);
    label("Simulated order",83,249,31,cream,700);
    [["Symbol","MEBL"],["Shares","10"],["Price","Rs 342.15"],["Value before fees","Rs 3,421.50"]].forEach(([k,v],i)=>{
      label(k,83,311+i*58,21,dim);
      label(v,350,311+i*58,22,cream,650);
    });
    box(83,555,433,62,gold,10);
    label("Approve demo trade",180,595,24,ink,700);
  });
  label("ILLUSTRATIVE DATA     /     SIMULATION ONLY",48,694,15,dim);
}

function otie(t) {
  const plum="#441025", berry="#851838", wine="#5b132a";
  box(0,0,1280,720,"#ecd5ad");
  disc(180,680,385,"#dfba85");
  disc(1210,50,300,"#f2dfbc");
  box(68,54,636,604,cream,32);
  label("Otie",112,135,56,plum,750);
  label("Family calendar",454,126,22,subtle);
  label("Thursday",112,220,35,plum,650);
  [3,4,5,6].forEach((hour,i)=>{
    box(197,270+i*99,464,1,"#d6b896");
    label(hour+":00",109,277+i*99,20,subtle);
  });
  box(219,470,210,113,"#ebcda0",14);
  label("Client call",238,510,24,plum,700);
  label("Maya   ·   5 PM",238,548,20,plum);
  reveal(t,.6,()=>{
    box(444,519,219,97,t<7?"#f0bdb0":"#eddaad",14);
    label("School pickup",458,555,23,plum,700);
    label(t<7?"Maya  ·  5:30 PM":"Arjun  ·  5:30 PM",458,590,20,plum);
  });
  reveal(t,1.8,()=>label(t<7?"Pickup overlaps the call":"Pickup confirmed",222,404,25,t<7?berry:wine,600));
  box(752,27,448,661,plum,51);
  box(764,40,424,635,"#eed7b3",40);
  box(764,40,424,97,wine,33);
  box(764,95,424,43,wine);
  disc(815,90,27,"#ffefd0");
  label("O",804,101,30,berry,700);
  label("Otie",864,89,27,cream,700);
  label("WhatsApp   /   Arjun",864,117,17,cream);
  const bubble=(lines,x,y,w,out=false)=>{
    box(x,y,w,lines.length*31+32,out?"#ecc89d":cream,19);
    lines.forEach((line,i)=>label(line,x+17,y+36+31*i,21,ink));
  };
  reveal(t,2.1,()=>bubble(["Maya has a call at 5. Can you","pick up Ethan at 5:30 today?"],786,169,352));
  reveal(t,5.3,()=>bubble(["Yes, I’ll get him."],963,293,200,true));
  reveal(t,7.2,()=>bubble(["You’re down for 5:30.","I’ll let Maya know."],786,382,263));
  reveal(t,9.6,()=>bubble(["Remind me at 5."],953,510,210,true));
  box(784,598,386,54,cream,27);
  label("Message",809,633,20,subtle);
}

function inbox(t) {
  box(0,0,1280,720,light);
  box(0,0,1280,96,"#4f0e21");
  label("One Inbox",49,61,31,cream,700);
  label("Register     /     Customer Service",405,58,22,cream);
  label("REVIEW QUEUE",1031,57,18,"#f6d6a8");
  box(44,130,554,550,cream,20);
  label("Original message",78,194,29,ink,700);
  label("Voice note   •   Roman Urdu",78,246,22,subtle);
  const a=progress(t,.4,3);
  for(let k=0;k<71;k++){
    let height=10+Math.abs(Math.sin(k*2.33)*Math.cos(k*.17))*63;
    box(81+6.73*k,330-height/2,4,height,k/71<a?"#801a39":"#e4c8ac",2);
  }
  reveal(t,1,()=>{
    label("“Street light B-17 ke paas band hai.",78,432,25,ink,600);
    label("Late fee bhi check kar dein.”",78,472,25,ink,600);
  });
  reveal(t,3.4,()=>{
    box(78,542,476,90,"#f4dcba",10);
    label("Two requests found",99,578,22,"#781431",700);
    label("Customer Service   /   Finance",99,610,19,ink);
  });
  box(626,130,610,550,cream,20);
  label("Review drafts",667,194,29,ink,700);
  reveal(t,3.9,()=>{
    label("01     Service complaint",667,264,22,"#7d1933",700);
    label("Location",667,320,20,subtle);
    label("Plot B-17",871,320,22,ink,600);
    label("Issue",667,373,20,subtle);
    label("Streetlight out",871,373,22,ink,600);
    box(667,407,521,64,t<8?"#761532":"#eed1a4",10);
    label(t<8?"Review and file   →":"Filed    ✓",835,448,22,t<8?cream:"#5e1024",700);
  });
  reveal(t,5.9,()=>{
    box(667,508,521,2,light);
    label("02     Late fee dispute",667,559,22,ink,700);
    label("Finance needs a payment reference",667,603,21,"#7b3436");
  });
}

function knowledge(t) {
  box(0,0,1280,720,"#330916");
  label("Knowledge Base",42,64,31,cream,700);
  label("OPERATIONS    /    PRIVATE",922,60,18,"#f7d4a8");
  box(40,100,1200,1,"#905160");
  label("Ask the archive",87,205,47,cream,650);
  box(87,243,1105,85,"#661632",16);
  label(type(t,"Who signs the closing checklist at the end of a shift?",.15),119,298,29,cream);
  reveal(t,2.4,()=>label("Operations access confirmed",91,395,22,"#ffcf8e",600));
  reveal(t,4.3,()=>label("Searching policy text and related passages…",91,443,22,"#e9bbb0"));
  reveal(t,6,()=>{
    box(88,472,1106,179,"#531324",14);
    label("The shift supervisor signs after reviewing the floor log.",118,533,28,cream,600);
    label("Source   /   Operations manual    •    Closing procedure, section 4",118,591,22,"#edc4b6");
    label("Open source   ↗",118,628,18,"#ffdc9e");
  });
}

function workshop(t) {
  box(0,0,1280,720,"#300b17");
  label("AutoInsight",48,69,33,cream,700);
  label("Job board     /     Workshop 01",802,66,25,"#ecc0ab");
  const phase=t<4?0:t<8?1:2;
  ["New jobs","In service","Ready"].forEach((title,index)=>{
    const x=45+index*399;
    box(x,126,382,544,"#501124",12);
    label(title,x+26,183,29,cream,600);
    box(x+24,224,334,110,"#74253c",10);
    label(["Civic   ·   Inspection","City   ·   Brake pads","Alto   ·   Air filter"][index],x+44,270,23,cream,600);
    label(["Bay 03","Bay 05","Bay 01"][index],x+44,307,19,"#f1c9b2");
  });
  const left=69+399*(progress(t,4,.7)+progress(t,8,.7));
  reveal(t,1.5,()=>{
    box(left,359,334,151,"#ffdb9c",10);
    label("Corolla   ·   Oil change",left+18,407,23,ink,700);
    label("Bay 02     /     #204",left+18,451,21,ink);
    label(["Job opened","Work started","Ready for pickup"][phase],left+18,484,19,ink);
  });
  box(69,556,1132,84,"#681f33",12);
  for(let k=0;k<32;k++){
    let h=8+Math.abs(Math.sin(k*.4+t*4)*Math.cos(k*.3))*39;
    box(89+k*6,598-h/2,4,h,"#ffdb9c",2);
  }
  label(["“Corolla ka oil change, bay do.”","“Kaam shuru ho gaya.”","“Gaari tayyar hai.”"][phase],325,609,26,cream,600);
}

async function render(name,draw){
  const encoder=spawn(ffmpeg,["-hide_banner","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgba","-s","1280x720","-r",String(speed),"-i","pipe:0","-c:v","libx264","-threads","3","-preset","veryfast","-crf","19","-pix_fmt","yuv420p","-movflags","+faststart",resolve(root,"videos",name+"-demo.mp4")],{stdio:["pipe","inherit","inherit"]});
  const done=once(encoder,"close");
  for(let i=0;i<speed*seconds;i++){
    draw(i/speed);
    if (i===speed*9) writeFileSync(resolve(root,"images/work",name+".webp"),canvas.toBuffer("image/webp",92));
    if(!encoder.stdin.write(canvas.data())) await once(encoder.stdin,"drain");
  }
  encoder.stdin.end();
  if((await done)[0]) throw Error("Failed to render "+name);
  console.log(name+" rendered");
}

async function main() {
  await render("psx-desk", psx);
  await render("otie", otie);
  await render("ib-extractor", inbox);
  await render("casino", knowledge);
  await render("autoinsight", workshop);
}
main().catch(err=>{console.error(err);process.exitCode=1});
