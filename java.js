let emojis=[{ emoji:"😊",message:"O-one diet coke plis! h-hef. . .", color:"yellow"},
    { emoji:"😢",message:"Pweriod cramps ui maaaa..", color:"blue"},
    { emoji:"😡",message:"I couldn't nap AUGH TCH..", color:"red"},
    { emoji:"😴",message:"Mimi tem. . .", color:"white"},
    { emoji:"🤩",message:"Gulab waley sir ne bola my assignment is the best!", color:"purple"},
    { emoji:"😎",message:"Biscuit and raw conrflex heh..", color:"cyan"}];

    let index=0;

    function pickEmoji(){
        document.getElementById("mood").innerText = emojis[index].emoji;
document.getElementById("tea").innerText= emojis[index].message;
document.body.style.backgroundColor=emojis[index].color;
index+=1;
if(index===emojis.length){
    index=0;
}
    }