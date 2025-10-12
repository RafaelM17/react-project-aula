import Inicio from "pages/inicio/indexInicio";
import Cabecalho from "../../projetc/src/componentes/Cabecalho/index.js";
import Rodape from "../../projetc/src/componentes/Rodape/indexRodape.js";
import Html from "Link/indexHtml";
import IndexFavorito from "./Link/IndexFavorito";
import Error from "Link/naoEncontrado";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import FavoritosProvider from "contextos/FavoritosContexto.js";

function AppRoutes() {
    return (
        <BrowserRouter>
         <Cabecalho />
            <FavoritosProvider>
            <Routes>
                <Route path="/" element={<Inicio />}></Route>
                <Route path="/html" element={<Html />}></Route>
                <Route path="/favorito" element={<IndexFavorito />}></Route>
                <Route path="*" element={<Error />} />
            </Routes>
            </FavoritosProvider>
           <Rodape />
        </BrowserRouter>
    )
}

export default AppRoutes;