
const jurusanData = {
    PSTI: {
        nama: "💻 PSTI",
        minimal: 90
    },
    SISTEL: {
        nama: "📡 SISTEL",
        minimal: 88
    },
    PGSD: {
        nama: "🏫 PGSD",
        minimal: 85
    },
    PGPAUD: {
        nama: "🧸 PGPAUD",
        minimal: 80
    },
    MKB: {
        nama: "🧬 MKB",
        minimal: 89
    }
};


function pilihJurusan(jurusan){

    localStorage.setItem("jurusan", jurusan);

    tampilToast("Jurusan berhasil dipilih");

    setTimeout(()=>{

        window.location.href="inputNilai.html";

    },700);

}

window.addEventListener("DOMContentLoaded",()=>{

    const namaJurusan=document.getElementById("namaJurusan");

    if(!namaJurusan) return;

    const jurusan=localStorage.getItem("jurusan");

    if(!jurusan){

        window.location.href="index.html";

        return;

    }

    namaJurusan.innerHTML=jurusanData[jurusan].nama;

    updateProgress();

});

document.addEventListener("input",()=>{

    updateProgress();

});

function updateProgress(){

    const input=document.querySelectorAll("input[type='number']");

    if(input.length===0) return;

    let isi=0;

    input.forEach(item=>{

        if(item.value!="") isi++;

    });

    const persen=Math.round((isi/input.length)*100);

    const bar=document.getElementById("progressBar");

    const text=document.getElementById("progressPersen");

    if(bar) bar.style.width=persen+"%";

    if(text) text.innerHTML=persen+"%";

}


const form=document.getElementById("formNilai");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

prosesNilai();

});

}

function prosesNilai(){

    const jurusan=localStorage.getItem("jurusan");

    const minimal=jurusanData[jurusan].minimal;

    const n1=parseFloat(document.getElementById("nilai1").value);

    const n2=parseFloat(document.getElementById("nilai2").value);

    const n3=parseFloat(document.getElementById("nilai3").value);

    if(

        isNaN(n1) ||

        isNaN(n2) ||

        isNaN(n3)

    ){

        tampilToast("Semua nilai harus diisi");

        return;

    }

    if(

        n1>100||

        n2>100||

        n3>100||

        n1<0||

        n2<0||

        n3<0

    ){

        tampilToast("Nilai harus 0-100");

        return;

    }

    document.getElementById("loading").style.display="block";

    document.getElementById("hasilCard").style.display="none";

    setTimeout(()=>{

        tampilHasil(

            jurusan,

            minimal,

            n1,

            n2,

            n3

        );

    },1200);

}

function tampilHasil(

jurusan,

minimal,

n1,

n2,

n3

){

document.getElementById("loading").style.display="none";

const rata=((n1+n2+n3)/3).toFixed(2);

const status=rata>=minimal;

const peluang=Math.min(

100,

Math.max(

0,

Math.round((rata/minimal)*100)

)

);

document.getElementById("hasilCard").style.display="block";

document.getElementById("hasilJurusan").innerHTML=

jurusanData[jurusan].nama;

document.getElementById("hasilMinimal").innerHTML=

minimal;

document.getElementById("hasilRata").innerHTML=

rata;

document.getElementById("hasilPersen").innerHTML=

peluang+"%";

const icon=document.getElementById("statusIcon");

const text=document.getElementById("statusText");

const pesan=document.getElementById("hasilPesan");

if(status){

icon.innerHTML="✔";

icon.style.background="#22c55e";

text.innerHTML="LULUS";

text.style.color="#16a34a";

pesan.innerHTML=

`
🎉 Selamat!

<br><br>

Rata-rata nilai kamu <b>${rata}</b>.

Kamu memenuhi syarat untuk jurusan

<b>${jurusan}</b>.
`;

}else{

icon.innerHTML="✖";

icon.style.background="#ef4444";

text.innerHTML="TIDAK LULUS";

text.style.color="#dc2626";

pesan.innerHTML=

`
Maaf,

rata-rata kamu hanya

<b>${rata}</b>

sedangkan minimal

<b>${minimal}</b>.
`;

}

localStorage.setItem("nilai1",n1);

localStorage.setItem("nilai2",n2);

localStorage.setItem("nilai3",n3);

}

/* ==========================================
   RESET
========================================== */

function resetData(){

localStorage.removeItem("nilai1");

localStorage.removeItem("nilai2");

localStorage.removeItem("nilai3");

document.getElementById("formNilai").reset();

document.getElementById("hasilCard").style.display="none";

updateProgress();

tampilToast("Data berhasil direset");

}


function kembali(){

window.location.href="index.html";

}



function tampilToast(text){

const toast=document.getElementById("toast");

if(!toast) return;

toast.innerHTML=text;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2500);

}