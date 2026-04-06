const { log } = require('console');
const express = require('express'); 
const path =  require('path');
const { send } = require('process');


const startServer = (options) => {
    const {port, public_path = 'public'} = options
    const app = express();

    //Para poder utilizar los Middleware se utilizar el .use
    app.use(express.static(public_path))

    app.get('/' , (req,res) =>{
        const indexPath = path.join(__dirname + `../../../${public_path }/index.html`)
        res.sendFile(indexPath);
    })

    app.listen(port, () => {
        console.log("Escuchando en el puerto", port);
        
    })
}

module.exports = {
    startServer
}