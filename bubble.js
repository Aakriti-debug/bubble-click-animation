document.body.addEventListener("click",(event)=>{
    const circle=document.createElement('div');
    circle.className='circle';
    circle.innerHTML="Hii";

    const x=event.clientX;
    const y=event.clientY;

    circle.style.left=`${x-50}px`
    circle.style.top=`${y-50}px`

    const backcolor=["red","green","orange","yellow","indigo","purple","voilet","wheat"];
    circle.style.backgroundColor=backcolor[Math.floor(Math.random()*backcolor.length)]


    document.body.appendChild(circle);

    
    setTimeout(()=>{
        circle.remove();

    },500)
})