class Drop {
  constructor() { //inisialisasi posisi dan kecepatan jatuh tetes hujan
    //pake this supaya bisa diakses di method lain
    this.x = random(width); //semacam atribut x dengan posisi acak di lebar canvas
    this.y = random(-500, -100); //posisi y acak di atas canvas
    this.z = random(0, 20); //nilai z untuk efek kedalaman
    this.len = map(this.z, 0, 20, 10, 20); //panjang tetes hujan berdasarkan nilai z (makin besar z, makin panjang)
    this.yspeed = map(this.z, 0, 20, 1, 10); //kecepatan jatuh berdasarkan nilai z (makin besar z, makin cepat)
  }

  fall() { //semacam method untuk mengupdate posisi y tetes hujan
    this.y = this.y + this.yspeed; //update posisi y dengan menambah kecepatan jatuh
    let grav = map(this.z, 0, 20, 0, 0.2); //gravitasi berdasarkan nilai z (makin besar z, makin besar gravitasi)
    this.yspeed += grav; //tambah kecepatan jatuh dengan gravitasi

    this.x += map(mouseX, 0, width, -2, 2); //efek angin berdasarkan posisi mouse di sumbu x

    if (this.y > height) { //jika tetes hujan sudah melewati bawah canvas
      this.y = random(-500, -100); //reset posisi y ke atas canvas
      this.yspeed = random(0, 20); //reset kecepatan jatuh
    }
  }

  show() { //method untuk nampilin tetes hujan
    let thick = map(this.z, 0, 20, 1, 3); //ketebalan garis berdasarkan nilai z (makin besar z, makin tebal)
    strokeWeight(thick); //set ketebalan garis
    stroke(138, 43, 226); //warna ungu untuk tetes hujan
    line(this.x, this.y, this.x, this.y + this.len); //gambar garis vertikal sebagai tetes hujan
  }
}
