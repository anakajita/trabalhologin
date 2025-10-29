// src/Cadastro.jsx
import { Link } from "react-router-dom";
import "./App.css";

function Cadastro() {
  return (
    <div className="container">
      <h1 className="titulo">CADASTRO</h1>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <label>NOME</label>
        <input type="text" placeholder="Digite seu nome" />

        <label>E-MAIL</label>
        <input type="email" placeholder="Digite seu e-mail" />

        <label>CPF</label>
        <input type="text" placeholder="Digite seu CPF" />

        <div className="row">
          <div style={{flex: 1}}>
            <label>USUÁRIO</label>
            <input className="input-sm" type="text" placeholder="Usuário" />
          </div>
          <div style={{flex: 1}}>
            <label>SENHA</label>
            <input className="input-sm" type="password" placeholder="Senha" />
          </div>
        </div>

        <label>CONFIRMAR SENHA</label>
        <input type="password" placeholder="Confirme sua senha" />

        <button type="submit" className="btn">CADASTRAR</button>
      </form>

      <p className="link">
        Já tem uma conta? <Link to="/login">Acesse</Link>
      </p>
    </div>
  );
}

export default Cadastro;

