import './App.css';
import { LoginForm } from './components/login-form/login-form';
import { Navbar } from './components/navbar/navbar';

function App() {
  return (
    <div>
      <Navbar />
      <LoginForm />
    </div>
  );
}

export default App;
