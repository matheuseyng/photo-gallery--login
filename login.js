document.addEventListener('DOMContentLoaded', () => {
    console.log(document.location)

     const botao = document.querySelector('.botao')

    botao.addEventListener('click', telalogin )

    function telalogin(){

        
        const usuario = document.getElementById('usuario').value;
        const senha = document.getElementById('senha').value;
        if(usuario == "" || senha == "") {
            alert('preencha todos os campos')
        }
        if(usuario == "matheuxs.eyng@gmail" && senha == "MatheusGatao123" ) {
            document.location.href = 'siteDoPaulo.html'
        }else{
            alert('credenciais erradas')
        }
    }
})