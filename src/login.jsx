
import { Link } from "react-router-dom";
import googleIcon from "/src/assets/google.png";
import facebookIcon from "/src/assets/facebook.png";
import appleIcon from "/src/assets/iphone.png";
import "./App.css";

function Login() {
  return (
    <div className="container">
      <h1 className="titulo">LOGIN</h1>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <label>E-MAIL</label>
        <input type="email" placeholder="Digite seu e-mail" />

        <label>SENHA</label>
        <input type="password" placeholder="Digite sua senha" />

        <button type="submit" className="btn">ENTRAR</button>
      </form>

      <div className="socials">
        <div className="icon-circle">
          <img src={facebookIcon} alt="Facebook" />
        </div>
        <div className="icon-circle">
          <img src={googleIcon} alt="Google" />
        </div>
        <div className="icon-circle">
          <img src={appleIcon} alt="Apple" />
        </div>
      </div>

      <p className="link">
        Não tem uma conta? <Link to="/cadastro">Junte-se a nós</Link>
      </p>
    </div>
  );
}

export default Login;
