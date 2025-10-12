import styles from './estiloBanner.module.css';
import bannerHome from '../../imagens/banner-home.png';
import bannerFavoritos from '../../imagens/banner-favoritos.png';

function Banner({ imagem }) {
  const imagens = {
    HOME: bannerHome,
    FAVORITOS: bannerFavoritos,
  };

  return (
    <div
      className={styles.capa}
      style={{ backgroundImage: `url(${imagens[imagem]})` }}
    ></div>
  );
}

export default Banner;
