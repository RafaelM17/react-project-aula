import styles from './card.module.css';
import favorita from './favoritar.png';

function Card( {id, titulo, capa}) {
    return (
        <div className={styles.container}>
          <img src={capa} alt= {titulo} className={styles.capa} />
            <h2 className='h2-card'>{titulo}</h2>
            <img src= {favorita} alt="Favoritar" className={styles.favoritar} />
        </div>
    );
}

export default Card;
    