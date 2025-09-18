
var num=Math.floor(Math.random()*10)
 var path="op"+num;
    document.querySelector(".audio").addEventListener("click", function(){
       
        var audio=new Audio("assets/"+path+".mp3");
        audio.play();
    })
    var ans=document.querySelector("h1");
    for(var i=0; i<10;i++){
        document.querySelectorAll(".char")[i].addEventListener("click", function(k){
            if(k.target.id==path){
               ans.innerHTML="Your Guess Is Right...😀";
            }
            else{
                ans.innerHTML="Sorry! You are Wrong 🫤 Try Again...";
            }
        })
    }
    document.querySelector("footer").addEventListener("click",function(){
        window.location.reload();
    })

