import { useState } from 'react'
import OperationController from './modules/controller/opertionController'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function App() {
  const [formData, setFormData] = useState({ num1: '', num2: '' });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nums = {
      num1: parseFloat(formData.num1),
      num2: parseFloat(formData.num2)
    };
    const res = await OperationController.suma(nums);
    setResult(res);
  };

  
  const handleCancel = () => {
    setFormData({ num1: '', num2: '' });
    setEditingUserId(null);
  };
/*
El diseño de la vista del front tiene que ser algo muy similar al proyecto de ADJ donde
teníamos un navbar y el nombre del proyecto, en vez de que diga el nombre del proyecto
debe decir tu nombre completo, grado y grupo (recuerda: en un navbar) y posteriormente en
el cuerpo de la vista pues ya tu formulario y demás cosas
*/
  return (
    <div>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Víctor Barrera Ocampo</Nav.Link>
            <Nav.Link href="#link">10 C</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
      <div>
        <h2>Suma de numeros</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            name="num1"
            placeholder="Número 1"
            value={formData.num1}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="num2"
            placeholder="Número 2"
            value={formData.num2}
            onChange={handleChange}
            required
          />
          <div>
            <button type="submit">Sumar</button>
          </div>
        </form>
        <h2>Resultado: {result !== null ? result : ''}</h2>
      </div>

    </div>
  )
}

export default App
