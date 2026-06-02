const mysql = require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'practica3_web_db'
});

db.connect((err) => {
    if (err){
        console.error('Error en la conexion con la bd: ' + err.message);
        return;
    }
    console.log('Conectado con MySQL');
});

module.exports = db;