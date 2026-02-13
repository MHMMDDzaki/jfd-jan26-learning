const http=require('http')
const fs=require('fs')

let profil = require("./profil")

http.createServer( function(request, response) {
    response.writeHead(200, {"content-type": "text/html"})
    if(request.url == "/") {
        fs.createReadStream("view/index.html").pipe(response)
    } else if (request.url == "/about"){
        response.write(
            `
            <h1>Halaman Profile ${profil.nama}</h1><hr>
            <p>PT Apa Aja</p>
            <button>Simpan</button>
            `
        )
    } else {
        response.write("<h1>URL tidak tersedia</h1>")
    }
    response.end()
}).listen(3000, function(){
    console.log("server tersedia di port 3000, http://localhost:3000")
})