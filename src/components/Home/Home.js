import React, { Component } from 'react';
import { auth, db } from '../../firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      userData: null,
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        this.setState({ user: user });

        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            this.setState({ userData: docSnap.data(), loading: false });
          } else {
            this.setState({ error: "No such document for user!", loading: false });
          }
        } catch (e) {
          this.setState({ error: "Error fetching user data: " + e.message, loading: false });
        }
      } else {
        this.setState({ user: null, userData: null, loading: false });
      }
    });
  }

  render() {
    const { loading, error, userData } = this.state;

    if (loading) {
      return <div>Loading user data...</div>;
    }

    if (error) {
      return <div>Error: {error}</div>;
    }

    const formattedBirthDate = userData && userData.birthDate
      ? new Date(userData.birthDate).toLocaleDateString('pt-BR') // Corrected formatting
      : 'N/A';

    return (
      <div>
        <h2 style={{ marginBottom: '30px' }}>Página de usuário autenticado</h2>
        {userData ? (
          <div>
            <p>Bem-vindo, {userData.name} {userData.lastname}!</p>
            <p>Email: {userData.email}</p>
            <p>Data de Nascimento: {formattedBirthDate}</p> {/* Display formatted birth date */}
          </div>
        ) : (
          <p>Nenhum dado de usuário encontrado.</p>
        )}
      </div>
    );
  }
}

export default Home;