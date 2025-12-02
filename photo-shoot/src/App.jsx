import { useState, useEffect } from 'react';
import './App.css';
import { saveValue, getValue } from './assets/components/save';
import Image from './assets/components/Image';

function App() {
  const [score, setScore] = useState(0);
  const [position, setPosition] = useState({top: '70%', left: '0%'});
  const [round, setRound] = useState(1);
  const [animal, setAnimal] = useState(Math.floor(Math.random() * 3));

  const animals = ["dog.png","horse.png","snake.png"];
  const shutter = new Audio('/src/assets/sounds/shutter.mp3');

  function newRound() {
    setAnimal(Math.floor(Math.random() * 3));
    setRound(round =>round + 1);
  }

  useEffect(() =>{
    const interval = setInterval(()=>{
      let top = Math.floor(Math.random() * 5) + 70 + '%';
      let left = parseInt(getValue());
      let moveleft = Math.floor(Math.random() * 10) + 10;
      if (left + moveleft < 99) {
        left += moveleft;
      } else {
        newRound();
        left = 1;
      }
      saveValue(left);
      left = getValue() + "%";
      setPosition({top, left});
    }, 1000)
    return ()=> clearInterval(interval);
  }, []);

  const handleClick = () => {
    setScore (score +1);
    shutter.play();
  };

  return (
    <>
      <div className='container'>
        <h1>Score: {score}</h1>
        <h2>Round: {round}</h2>
        <span className='animal' style={{top:position.top, left:position.left}} onClick={handleClick}>
        <Image img_file={animals[animal]} alt={"animal walking"} />
        </span>
      </div>
    </>
  );
}

export default App
