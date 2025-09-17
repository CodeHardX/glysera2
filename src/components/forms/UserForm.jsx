import styles from "../../styles/User.module.css";
import { useState, useEffect } from 'react';

function UserForm() {

const [usuarios, setUsuarios] = useState([]);
const [carregando, setCarregando] = useState(true);

 useEffect(() => {
  fetch('http://localhost:3000/usuarios')
    .then(response => response.json())
    .then(data => {
      setUsuarios(data);
      setCarregando(false);
    })
    .catch(error => console.error('Erro ao buscar dados:', error));
}, []);
if (carregando) {
    return "Carregando";
}
    return (
        <div>
              <h2>Usuários</h2>
      <table className={styles.tabela}>
        <thead className={styles.cabecalho}>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr className={styles.linha} key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.nome}</td>
              <td>{usuario.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
        </div>
    );
}

export default UserForm;