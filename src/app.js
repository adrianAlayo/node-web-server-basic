const { envs } = require('./config/env');
const { startServer } = require('./server/server');

const main = () =>{
    startServer({
        port: envs.PORT,
        publuc_path: envs.PUBLIC_PATH
    })
}

// Funcion agnostica autoconvocada, agnostica porque no tiene nombre y convocada porque lo ejecutamos con las parentesis
( (Async) => {
    main()
})()