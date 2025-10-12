import { Link } from "react-router-dom";
import styles from './CabecalhoCss.css';
import logo from '../../imagens/logo.png';
import CabecalhoLink from "../CabecalhoLink";



function Cabecalho() {
    return (
        <header className={styles.cabealho}>
            <Link to="/">
            <img className="logo" src={logo} alt="logo" />
            </Link>
        <CabecalhoLink url="./">
        HOME
        </CabecalhoLink>
        <CabecalhoLink url="./favorito">FAVORITO</CabecalhoLink>
        
        <CabecalhoLink url="./sobre">SOBRE</CabecalhoLink>
        <CabecalhoLink url="./html">HTML</CabecalhoLink>
        
        
        </header>
    )

}
export default Cabecalho;