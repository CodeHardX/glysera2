import UserForm from "../components/forms/UserForm";
import Menu from "../components/items/Menu";
import styles from "../styles/Home.module.css"

function UserPage(){

  return(
   
      <div className={styles.container}>
        <header></header>
        <Menu/>
        <main>
         <UserForm/>
        </main>
        <footer>
          <p className={styles.pragraph}>Todos os direitos reservados.</p>
        </footer>
      </div>
  );
}

export default UserPage;