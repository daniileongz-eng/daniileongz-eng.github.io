// MODO OSCURO
function toggleDark(){
    document.body.classList.toggle("light");
}

// TEXTO DINÁMICO
const textos = [
    "Sistema Médico Inteligente",
    "Atención 24/7",
    "Tecnología de última generación"
];

let i = 0;

setInterval(()=>{
    document.getElementById("titulo").innerText = textos[i];
    i = (i + 1) % textos.length;
},3000);