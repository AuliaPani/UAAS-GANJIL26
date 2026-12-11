// variabel untuk menyiumpan porsi makan kucing
// dengan nilai awal nol(0)
let porsi = 0

//siapkan aset suara di variabel
let suaramakan = new Audio("minigame/tabung.mp3")
let suaramain = new Audio ("minigame/tarik.mp3")
let suarariset = new Audio ("minigame/riset.mp3")


function tabung() {
  // efek suara makan
  suaramakan.currentTime = 0
  suaramakan.play()
  
// 1.ambil tekas dari input angka kotak teks
let teksinput = document.getElementById('input-koin').value 

// 2.ubah string menjadi agka
let jumblahmakanan = Number (teksinput)

// 3.oprasi penjumblahan agka
porsi = porsi + jumblahmakanan
  
updateTampilan()

}


//fungsi mengajak main kucing (porsi dkurangi 1)
function tarik() {
  // efek suara main
suaramain.currentTime = 0
suaramain.play()

  if (porsi > 0) {
    porsi = porsi - 1
    }  
  
  updateTampilan()
  
}
function reset() {
  // efek suara riset
  suarariset.currentTime = 0
  suarariset.play()
  
  porsi = 0
  
  updateTampilan()
}




//fungsi untuk memperbarui tampilan html
function updateTampilan(){
  // update angaka porsi makan
  document.getElementById('teks-porsi').innerText = porsi
  
  if (porsi >= 20) {
    // ganti gambar menjadi kucing gemuk
    document.getElementById('foto-koin').src = "minigame/koin3.jpg"
    
    //menampilkan tulisan kucing gemuk
    document.getElementById('status-koin').innerText = "sudah kaya 🤑💰"
    
  } else if (porsi >= 5) {
    
    //ganti gambar kucing menjadi sedang
    document.getElementById('foto-koin').src = "minigame/koin2.jpg"
  
    //menampilkan tulisan kucing sedang 
    document.getElementById('status-koin').innerText = "tambah koin🪙"
  
} else {
  //ganti gambar kucing menjadi sedang
    document.getElementById('foto-koin').src = "minigame/koin1.jpg"
  
    //menampilkan tulisan kucing sedang 
    document.getElementById('status-koin').innerText = "mulai menabung🪙"
}
}