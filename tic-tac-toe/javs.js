let boxs=document.querySelectorAll(".button");
let reset=document.querySelector(".reset");
let para=document.querySelector("h3");
let newgam=document.querySelector(".newgame");
let hide=document.querySelector(".hide");
let hide2=document.querySelector(".hide2");
let allFilled = true;

const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],

];

a="x";
b="o";
player=a;
i=0;

    boxs.forEach((box) => {
        
        box.addEventListener("click",() => {
            box.innerText = player;
            a=player;
            player=b;
            b=a;
            box.disabled=true;
            win();
            i++;
            if(i==9){
                hide2.classList.remove("hide2");
               
            }

        });
        
        
    });





    
    

  function  win (){
    for(pat of winpattern)
    {
        pos1=boxs[pat[0]].innerText;
        pos2=boxs[pat[1]].innerText;
        pos3=boxs[pat[2]].innerText;
        // console.log(pat[0],pat[1],pat[2]);
        // console.log(pos1,pos2,pos3);
   
    if(pos1!="" && pos2!="" && pos3!=""){
        if(pos1===pos2&&pos2 ===pos3){
           winer(pos1);
        }
       
    }
};




function winer(player) {
    para.innerText=`${player } is the winner`
    hide.classList.remove("hide");
    disableboxs();
};

disableboxs=()=>{
    for(box of boxs){
        box.disabled=true;
    };
};

enableboxs=()=>{
    for(box of boxs){
        box.disabled=false;
        box.innerText="";
    };
};


};

 function newgame(){
    enableboxs();
    hide.classList.add("hide");
    hide2.classList.add("hide2");


}



newgam.addEventListener("click",newgame);
reset.addEventListener("click",newgame);