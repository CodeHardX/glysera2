import { useState } from 'react';
import styles from "../../styles/Login.module.css";

function RegisterForm() {
  // Estado para armazenar os dados do formulário
  const [dadosDoFormulario, setDadosDoFormulario] = useState({
    nome: '',
    email: ''
  });

  // Função para lidar com a mudança no campo de entrada
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setDadosDoFormulario((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  // Função que será chamada quando o botão "Cadastrar" for pressionado
  const handleSubmit = async (event) => {
    event.preventDefault(); // Previne o comportamento padrão de envio do formulário

    // Enviar os dados para o backend
    const response = await fetch('http://localhost:3000/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ usuario: dadosDoFormulario })
    });

    // Pegar a resposta do servidor (novo usuário)
    const novoUsuario = await response.json();

    // Atualizar o estado dos usuários 
    // setUsuarios([...usuarios, novoUsuario]);

    // Limpar o campo do formulário após o envio
    setDadosDoFormulario({ nome: '', email: '' });
  };

  return (
    <div className={styles.LoginForm}>
      <label>Nome</label>
      <input
        type="text"
        name="nome"
        placeholder="Digite seu nome"
        value={dadosDoFormulario.nome}
        onChange={handleInputChange}
      />
      <label>Email</label>
      <input
        type="email"
        name="email"
        placeholder="Digite seu email"
        value={dadosDoFormulario.email}
        onChange={handleInputChange}
      />
      <button onClick={handleSubmit}>Cadastrar</button>
    </div>
  );
}

export default RegisterForm;