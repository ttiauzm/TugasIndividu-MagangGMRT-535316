let drops = []; //untuk simpen objek Drop

function setup() {//fungsi untuk bikin canvas dan bikin objek Drop lalu disimpen di array drops
  createCanvas(windowWidth, windowHeight); //ukuran canvas sesuai ukuran window
  for (let i = 0; i < 500; i++) { //bikin 500 objek Drop
    drops[i] = new Drop(); //buat objek Drop baru dan simpen di array drops
  }
}

function draw() { //fungsi untuk nampilin latar belakang hitam dan nampilin objek Drop
  background(0, 0, 0); //latar belakang hitam
  for (let i = 0; i < drops.length; i++) { //looping buat nampilin semua tetes hujan
    drops[i].fall(); //panggil method fall buat ngupdate posisi tetes hujan
    drops[i].show(); //panggil method show buat nampilin tetes hujan
  }
}

function windowResized() { //fungsi untuk ngeset ulang ukuran canvas saat window diubah ukurannya
  resizeCanvas(windowWidth, windowHeight); //ubah ukuran canvas sesuai ukuran window
}
