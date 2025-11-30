import './App.css'

function App() {
  const handleCreateUser = () => {
    // Simulate user creation
    alert('Пользователь создан!')
  }

  return (
    <>
      <div className="card">
        <button onClick={handleCreateUser}>
          Создать пользователя
        </button>
      </div>
    </>
  )
}

export default App
