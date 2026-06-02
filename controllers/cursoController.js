const Curso = require('../models/Curso');

//READ

exports.index = (req, res) => {
    Curso.getAll((err, cursos) => {
        if (err) {
            return res.status(500).send('error al obtener los cursos');
        }
        res.render('cursos/index', {cursos});
    });
};

//CREATE
exports.nuevo = (req, res) => {
    res.render('cursos/form', {curso: null, accion: 'crear'});
};

exports.crear = (req, res) => {
    const {nombre_curso, instructor, creditos, cupo_maximo} = req.body;
    Curso.create({nombre_curso, instructor, creditos, cupo_maximo}, (err) => {
        if (err) {
            res.status(500).send('Error al crear el curso');
        }
        res.redirect('/cursos');
    });
};

//UPDATE
exports.editar = (req, res) => {
    Curso.getById(req.params.id, (err, rows) => {
        if (err || rows.length === 0) {
            return res.status(404).send('Curso no encontrado');
        }
        res.render('cursos/form', {curso: rows[0], accion: 'editar'});
    })
}

exports.actualizar = (req, res) => {
    const {nombre_curso, instructor, creditos, cupo_maximo} = req.body;
    Curso.update(req.params.id, {nombre_curso, instructor, creditos, cupo_maximo}, (err) => {
        if (err){
            return res.status(500).send('Error al actualizar el curso');
        }
        res.redirect('/cursos');
    });
}

//DELETE
exports.eliminar = (req, res) => {
    Curso.delete(req.params.id, (err) => {
        if (err){
            return res.status(500).send('Error al eliminar el curso');
        }
        res.redirect('/cursos');
    });
}