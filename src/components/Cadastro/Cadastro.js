import { Component } from 'react';
import { Link } from 'react-router-dom';
import { db, auth } from '../../firebase/firebase';
import { setDoc, doc } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";

class Cadastro extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      lastname: '',
      email: '',
      password: '',
      birthDate: '',
      users: []
    };
  }

  create = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, this.state.email, this.state.password);
      const userUid = userCredential.user.uid;

      await setDoc(doc(db, "users", userUid), {
        name: this.state.name,
        lastname: this.state.lastname,
        email: this.state.email,
        birthDate: this.state.birthDate
      });

      alert('Usuário criado com sucesso!');
    } catch (e) {
      alert('Erro ao criar usuário: ' + e.message);
    }
  }

  render() {
    return (
      <div>
        <Link to="/">Voltar para a página inicial</Link>
        <h2>Cadastro de usuário</h2>
        <input type='text' placeholder='Nome' onChange={e => this.setState({ name: e.target.value })} />
        <br />
        <input type='text' placeholder='Sobrenome' onChange={e => this.setState({ lastname: e.target.value })} />
        <br />
        <input type='email' placeholder='E-mail' onChange={e => this.setState({ email: e.target.value })} />
        <br />
        <input type='password' placeholder='Senha' onChange={e => this.setState({ password: e.target.value })} />
        <br />
        <input type='date' placeholder='Data de Nascimento' onChange={e => this.setState({ birthDate: e.target.value })} />
        <br />
        <div style={{ textAlign: 'center' }}>
          <button onClick={this.create}>Criar</button>
        </div>
      </div>
    );
  }
}

export default Cadastro;