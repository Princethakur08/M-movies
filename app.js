 let search = document.getElementById('search');
 let search_icon = document.getElementById('search_icon');

 search_icon.addEventListener('click', () => {
         search.classList.toggle('search_input');
     });

  

let start_seekbar_end = document.querySelector('.start_seekbar_end')
let cc_vol_screen = document.querySelector('.cc_vol_screen');
let vol = document.getElementById('vol');
let vol_icon = document.getElementById('vol_icon');

vol_icon.addEventListener('click',()=>{
    cc_vol_screen.classList.toggle('cc_vol');
    start_seekbar_end.classList.toggle('start_seekbar');
    vol.classList.toggle('input_vol');
 })
let header_dur = document.getElementById('header_dur');
let header_gen = document.getElementById('header_gen');
let header_title = document.getElementById('header_title');
let header_pra = document.getElementById('header_pra'); 
let header = document.getElementsByTagName('header')[0];

const slider_load = () => {
    setTimeout(() => {
        header.style.background = "url('img/121214.jpg')no-repeat center center/cover"
         header_dur.innerText = "1h 57min";
        // header_gen.innerHTML = "<i class="fa-solid fa-star"> </i> 6.5
        // <span>comedy / Action / sci-fi </span>";1
        header_title.innerText ="Ant-man";
        header_pra.innerText="Ant-Man is a 2015 American superhero film based on the Marvel Comics characters of the same name: Scott Lang and Hank Pym. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, ";
    }, 5000)

}

slider_load();


let plays = document.getElementById('play');
let videos = document.getElementById('video');
let plat_btn = document.getElementById('play_btn');


play_btn.addEventListener('click',() =>{
    videos.play();
})

