import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

const firstName = "John"; // Change this to "" to test the fallback

function App() {
  return (
    <Container className="mt-5">
      <Card style={{ width: '18rem', margin: 'auto' }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>
      
      <div className="mt-3 text-center">
        <p>Hello, {firstName ? firstName : "there!"}</p>
        {firstName && <img src="https://via.placeholder.com/50" alt="Profile" />}
      </div>
    </Container>
  );
}

export default App;