import styles from './estiloBanner.module.css';
import bannerHome from '../../imagens/banner-home.png';

function Banner2() {
    return (
        <div className={styles.capa}>
            style={
                { backgroundImage: `url(${bannerHome})` }
            }

        </div>
    )
}
export default Banner2;