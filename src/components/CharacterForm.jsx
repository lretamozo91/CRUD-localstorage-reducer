import { useEffect, useState } from 'react';
import { Button, Form, Modal } from "react-bootstrap";

const CharacterForm = ({ show, onHide, addCharacter, editingCharacter, updateCharacter }) => {
  
  const [personaje, setPersonaje] = useState('');
  const [anime, setAnime] = useState('');

  useEffect(() => {
    if (editingCharacter) {
      setPersonaje(editingCharacter.personaje);
      setAnime(editingCharacter.anime);
    } else {
      setPersonaje('');
      setAnime('');
    }
  }, [editingCharacter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!personaje || !anime) return;

    const newCharacter = editingCharacter
      ? {...editingCharacter, personaje, anime }
      : { id: Date.now(), personaje, anime }

    editingCharacter ? updateCharacter(newCharacter) : addCharacter(newCharacter);
    setPersonaje('');
    setAnime('');
  };


  return (
    <>
      <Modal show={show} onHide={onHide}>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>{editingCharacter ? 'Editar personaje' : 'Agregar personaje'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="formBasicPersonaje">
              <Form.Label>Personaje</Form.Label>
              <Form.Control 
                type="text" 
                value={personaje}
                placeholder="Personaje" 
                onChange={(e) => setPersonaje(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicAnime">
              <Form.Label>Anime</Form.Label>
              <Form.Control 
                type="text" 
                value={anime}
                placeholder="Anime" 
                onChange={(e) => setAnime(e.target.value)}  
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button type="button" variant="secondary" onClick={onHide}>Cancelar</Button>
            <Button variant="primary" type="submit">
              {editingCharacter ? 'Actualizar' : 'Agregar'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default CharacterForm;
