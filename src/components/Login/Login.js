import { Component } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../../firebase/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const SUCCESS_MESSAGE = 'Acessado com sucesso!';
const ERROR_MESSAGE = 'Falha na autenticação';

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      password: '',
      message: ''
    };
  }

  handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, this.state.email, this.state.password);
      this.setState({ message: SUCCESS_MESSAGE });
      this.props.navigate('/home');
    } catch (error) {
      this.setState({ message: `${ERROR_MESSAGE}: ${error.message}` });
    }
  };

  render() {
    return (
      <div>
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

        <div style={{ textAlign: 'center' }}> {/* Centering div */}
          <button
            onClick={this.handleLogin}
          >
            Acessar
          </button>
        </div>
        {this.state.message && <p>{this.state.message}</p>}
        <p>
          Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </div>
    );
  }
}

export default Login;