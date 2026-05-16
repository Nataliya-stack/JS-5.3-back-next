const next = document.querySelector("#next");  
const back = document.querySelector("#back"); 

const photos = ["./img/1.avif", "./img/2.avif", "./img/3.avif", "./img/4.avif", "./img/5.avif", "./img/6.avif", "./img/7.avif", "./img/8.avif", "./img/9.avif", "./img/10.avif", "./img/11.avif", "./img/12.avif", "./img/13.avif", "./img/14.avif", "./img/15.avif", "./img/16.avif", "./img/17.avif", "./img/18.avif", "./img/19.avif", "./img/20.avif", "./img/21.avif", ",/img/22.avif", "./img/23.avif", "./img/24.avif", "./img/25.avif", "./img/26.avif", "./img/27.avif", "./img/28.avif", "./img/29.avif", "./img/30.avif", "./img/31.avif", "./img/32.avif"];

let i = 0;  

next.addEventListener("click", () => {
   i++;  
    if (i > photos.length - 1 ) { 
        i = 0; 
    }
    document.querySelector("#picture").src = photos [i]; 
})

back.addEventListener("click", () => {
    i--; 
    if (i < 0) { 
        i = photos.length - 1; 
    }
    document.querySelector("#picture").src = photos [i];
})