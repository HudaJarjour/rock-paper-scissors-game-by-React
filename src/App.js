import { useState, useEffect } from 'react';
import './App.css';
import Container from '@mui/material/Container';

// استيراد الصور من src
import chooseImg from './assets/images/choose.png';
import randomImg from './assets/images/random.png';
import rockImg from './assets/images/rock.png';
import paperImg from './assets/images/paper.png';
import scissorsImg from './assets/images/scissors.png';

function App() {
  const [src1, setSrc1] = useState(chooseImg);
  const [src2, setSrc2] = useState(randomImg);
  const [res, setRes] = useState("");
  const [save, setSave] = useState(JSON.parse(localStorage.getItem("match")) || []);
  const [state, setState] = useState(true);

  useEffect(() => {
    localStorage.setItem("match", JSON.stringify(save));
  }, [save]);

  const choices = ["rock", "paper", "scissors"];
  const images = {
    rock: rockImg,
    paper: paperImg,
    scissors: scissorsImg
  };

  function playGame(playerSelection) {
    setSrc1(images[playerSelection]);
    setState(false);
    const shuffleInterval = setInterval(() => {
      const computerSelection = choices[Math.floor(Math.random() * choices.length)];
      setSrc2(images[computerSelection]);
    }, 50);

    setTimeout(() => {
      clearInterval(shuffleInterval);
      const computerSelection = choices[Math.floor(Math.random() * choices.length)];
      setSrc2(images[computerSelection]);
      const result = getResult(playerSelection, computerSelection);
      setRes(result);
      saveResult(playerSelection, computerSelection, result);
      setState(true);
    }, 2000);

    setTimeout(() => {
      setSrc1(chooseImg);
      setSrc2(randomImg);
      setRes("");
    }, 4000);
  }

  function getResult(player, computer) {
    if (player === computer) return "Draw";
    else if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      return "Win";
    } else return "Lose";
  }

  function saveResult(player, computer, result) {
    setSave([...save, { player, computer, result }]);
  }

  let winCount = save.filter((match) => match.result === "Win").length;
  let loseCount = save.filter((match) => match.result === "Lose").length;
  let drawCount = save.filter((match) => match.result === "Draw").length;

  return (
    <div className="App">
      <h2>Rock Paper Scissors Game</h2>
      <Container maxWidth="lg">
        <div className='upper-bar'>
          <div className='buttons'>
            <button onClick={() => { playGame("rock") }} disabled={!state}>
              <img src={rockImg} alt="Rock" />
              Rock
            </button>
            <button onClick={() => { playGame("paper") }} disabled={!state}>
              <img src={paperImg} alt="Paper" />
              Paper
            </button>
            <button onClick={() => { playGame("scissors") }} disabled={!state}>
              <img src={scissorsImg} alt="Scissors" />
              Scissors
            </button>
          </div>
          <div className='result'>{res}</div>
        </div>

        <div className='game-container'>
          <div className='choice-container'>
            <h2>You</h2>
            <img src={src1} alt="Your Choice" />
          </div>
          <div className='versus'>Versus</div>
          <div className='choice-container'>
            <h2>Computer</h2>
            <img src={src2} alt="Computer Choice" />
          </div>
        </div>

        <div className='history-container'>
          {save.length > 0 && (
            <>
              <table>
                <caption>Match History</caption>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Your Choice</th>
                    <th>Computer's Choice</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {save.map((s, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{s.player}</td>
                      <td>{s.computer}</td>
                      <td>{s.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className='stats'>
                <div>Win <span>{winCount}</span></div>
                <div>Lose <span>{loseCount}</span></div>
                <div>Draw <span>{drawCount}</span></div>
              </div>
            </>
          )}
        </div>

        <div className='reset-container'>
          {save.length > 0 && (
            <button className='reset-btn' onClick={() => { setSave([]); }}>
              Reset Score
            </button>
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;
