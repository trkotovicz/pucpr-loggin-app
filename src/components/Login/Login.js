import { Component } from 'react';
import { Link } from 'react-router-dom';

const VALID_EMAILS = ['eduardo.lino@pucpr.br', 'thais@email.com'];
const VALID_PASSWORD = '123456';
const SUCCESS_MESSAGE = 'Acessado com sucesso!';
const ERROR_MESSAGE = 'Usuário ou senha incorretos!';

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      password: '',
      message: ''
    };
  }

  handleLogin = () => {
    if (VALID_EMAILS.includes(this.state.email)
      && this.state.password === VALID_PASSWORD) {
      this.setState({ message: SUCCESS_MESSAGE });
    } else {
      this.setState({ message: ERROR_MESSAGE });
    }
  };

  render() {
    return (
      <div style={{ fontFamily: 'Arial, sans-serif' }}>
        <h2>Login</h2>

        <div>
          <input
            type="email"
            value={this.state.email}
            onChange={e => this.setState({ email: e.target.value })}
            placeholder="Seu e-mail"
          />
        </div>

        <div>
          <input
            type="password"
            value={this.state.password}
            onChange={e => this.setState({ password: e.target.value })}
            placeholder="Sua senha"
          />
        </div>

        <button
          onClick={this.handleLogin}
        >
          Acessar
        </button>
        {this.state.message && <p>{this.state.message}</p>}
        <p>
          Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </div>
    );
  }
}

export default Login;