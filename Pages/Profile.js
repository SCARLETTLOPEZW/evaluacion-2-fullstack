import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import ProfilePreferences from '../components/ProfilePreferences';

const Profile = () => {
  const { user } = useAuth();

  return (
    <Container>
      <h2 className="my-3">Mi Perfil</h2>
      {user ? (
        <>
          <Card className="mb-3">
            <Card.Body>
              <div><strong>Email:</strong> {user.email}</div>
              <div><strong>Tipo:</strong> {user.membershipType}</div>
              {user.discount > 0 && <div><strong>Descuento:</strong> {user.discount * 100}%</div>}
              {user.freeTasting && <div>Incluye cata gratuita mensual</div>}
            </Card.Body>
          </Card>
          <ProfilePreferences />
        </>
      ) : (
        <div>Debes iniciar sesión</div>
      )}
    </Container>
  );
};

export default Profile;