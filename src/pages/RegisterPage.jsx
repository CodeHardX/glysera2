import RegisterForm from "../components/forms/RegisterForm";
import Menu from "../components/items/Menu";
import styles from "../styles/Home.module.css"

function RegisterPage(){

  return(
   
      <div className={styles.container}>
        <header></header>
        <Menu/>
        <main>
         <RegisterForm/>
        </main>
        <footer>
          <p className={styles.pragraph}>Todos os direitos reservados.</p>
        </footer>
      </div>
  );
}

export default RegisterPage;