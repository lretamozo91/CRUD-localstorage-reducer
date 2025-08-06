import { Button, Container } from "react-bootstrap";
import { characterReducer } from "./reducers/characterReducer"
import CharacterList from "./components/CharacterList";
import CharacterForm from "./components/CharacterForm";
import { useEffect, useReducer, useState } from "react";

const App = () => {
  const [charactersState, dispatch] = useReducer(characterReducer, []);
  const [editingCharacter, setEditingCharacter] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // cargar personajes desde el localstorage al iniciar
  useEffect(() => {
    const stored = localStorage.getItem('charactersState');
    if (stored) {
      dispatch({ type: 'initialize', payload: JSON.parse(stored) });
    }
  }, []);

  // guardar en localstorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem('charactersState', JSON.stringify(charactersState))
  }, [charactersState]);
  
  const handleAdd = (character) => {
    dispatch({ type: 'add', payload: character});
    setShowModal(false);
  }

  const handleUpdate = (character) => {
    dispatch({ type: 'update', payload: character});
    setEditingCharacter(null);
    setShowModal(false);
  }

  const handleDelete = (id) => {
    dispatch({ type: 'delete', payload: id});
  }
  
  const handleEdit = (character) => {
    setEditingCharacter(character);
    setShowModal(true);
  }

  const handleAddNew = () => {
    setEditingCharacter(null);
    setShowModal(true);
  }

  return (
    <Container>
      <h1 className='mb-5'>CRUD de personajes de anime</h1>

      <Button className="mb-4" variant="success" onClick={handleAddNew}>
        Agregar personaje
      </Button>

      <CharacterList
        characters={charactersState} 
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <CharacterForm
        show={showModal}
        onHide={() => setShowModal(false)}
        addCharacter={handleAdd} 
        editingCharacter={editingCharacter}
        updateCharacter={handleUpdate}
      />
    </Container>
  )
}

export default App
