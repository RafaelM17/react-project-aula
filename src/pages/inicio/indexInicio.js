
import Banner from "../../componentes/Banner/indexBanner.js";
import Titulo from "../../componentes/Titulo/indexTitulo.js";
import Card from "../../componentes/Card/indexCard.js";
import videos from "../../json/db.json";
import styles from "./inicio.module.css";


function Inicio() {
    return (
        <>
        
      
        <Banner imagem="HOME"/>
     
          <Titulo>
            <h1>Bem-vindo ao meu site!</h1>         
          </Titulo>

    
          <section className={styles.container}>
            {videos.map((video) => {
              return <Card {...video} key={video.id} />
            })}
          </section>         

         </>
    )
}
export default Inicio;