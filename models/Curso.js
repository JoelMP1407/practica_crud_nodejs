const  db = require('../config/database');

class Curso {
    static getAll(callback) {
        db.query('SELECT * FROM cursos', callback);
    }
    static getById(id, callback){
        db.query('SELECT * FROM cursos WHERE id = ?', [id], callback);
    }
    static create(data, callback){
        const sql = 'INSERT INTO cursos (nombre_curso, instructor, creditos, cupo_maximo) VALUES (?, ?, ?, ?)';
        db.query(sql, [data.nombre_curso, data.instructor, data.creditos, data.cupo_maximo], callback);
    }
    static update(id, data, callback){
        const sql = 'UPDATE cursos SET nombre_curso = ?, instructor = ?, creditos = ?, cupo_maximo = ? WHERE id = ?';
        db.query(sql, [data.nombre_curso, data.instructor, data.creditos, data.cupo_maximo, id], callback);
    }
    static delete(id, callback){
        db.query('DELETE FROM cursos WHERE id = ?', [id], callback);
    }
}

module.exports = Curso;