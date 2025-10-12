
import { Link } from "react-router-dom";
import './estilo/naoEncontrado.css'; 


function Error() {
    return (
        <div>
            <h1 className="error">Erro 404</h1>
            <p>Página não encontrada!</p>
            <Link to="/"><button>Voltar para a página inicial</button></Link>
        </div>
    )
}
export default Error;