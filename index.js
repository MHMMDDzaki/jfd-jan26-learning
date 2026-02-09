var caca = {
    berat: 45,
    tinggi: 155,
    hobi: ["nonton","makan"],
    sebutkanHobby: function() {
        document.writeln("Hobby Caca:<br>")
        // console.log("Hobby Caca:")
        for(var i = 0; i<this.hobi.length; i++){
            // console.log(`${i+1}. ${this.hobi[i]}`)
            document.writeln(`${i+1}. ${this.hobi[i]}<br>`)
        }
    }
}

caca.sebutkanHobby()