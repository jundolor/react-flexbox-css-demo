//import logo from './logo.svg';
import './App.css';
import Flexbox from './components/Flexbox/index';

function App() {
  return (
    <div className="App">
      <Flexbox>
        <Flexbox.Header></Flexbox.Header>
        <Flexbox.Containers></Flexbox.Containers>
        <Flexbox.DirectionSelection></Flexbox.DirectionSelection>
        <Flexbox.JustifySelection></Flexbox.JustifySelection>
        <Flexbox.AlignSelection></Flexbox.AlignSelection>
        <Flexbox.Footer></Flexbox.Footer>
      </Flexbox>
    </div>
  );
}

export default App;
