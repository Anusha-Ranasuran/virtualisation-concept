
import './App.css'
import NormalList from './components/NormalList'
import VirtualizedList from './components/VirtualizedList';

function App() {
   const items = Array.from({ length: 10000 }, (_, index) => `Item ${index + 1}`);

  return (
    <>
     {/* <NormalList/> */}
     <VirtualizedList items={items} itemHeight={40} windowHeight={600}/>
    </>
  )
}

export default App
