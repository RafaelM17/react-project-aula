import Banner from "componentes/Banner/indexBanner";
import styles from "../../src/Link/estilo/estiloFavorito.module.css";

function Favorito(){
    return(
        <div>
            <Banner imagem="FAVORITOS"/>
            <h1 className={styles.titulo}>Favorito</h1>
            <p>Pagina de Favoritos</p>

            <section className={styles.container}>
         
            </section>
        </div>
    )
}

export default Favorito;