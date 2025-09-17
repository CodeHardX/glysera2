import styles from "../../styles/Menu.module.css";
import { FaUsers } from "react-icons/fa";

function ItemUser(){
    return(
        <>
         <FaUsers className={styles.icon}/>
         <span className={styles.text}>Usuarios</span>
        </>
    )
}

export default ItemUser;
