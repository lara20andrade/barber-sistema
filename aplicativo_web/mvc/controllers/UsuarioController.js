class UsuarioController{

    index(req, res){
        res.json({msg: "funcionando"})
    }
}

module.exports = new UsuarioController ()