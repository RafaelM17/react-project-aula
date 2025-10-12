import styles from "../../componentes/Container/estilo.css";

function Container( children ) {
    return (
        <section className={styles.container}>
            {children}
            <h1>Conteúdo do Container</h1>
        </section>
    )
}
export default Container;