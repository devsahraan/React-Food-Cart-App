import styles from "./CustomSection.module.css"

const CustomSection = ({children}) =>{
    return   <section className={`container-fluid ${styles["customsection"]}`}>
        {children}
    </section>
}

export default CustomSection;