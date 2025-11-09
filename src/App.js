import { useState,useEffect } from 'react';
import './App.css';
import Container from '@mui/material/Container';

function App() {
  const[src1,setSrc1]=useState("/images/choose.png");
  const[src2,setSrc2]=useState("/images/random.png");
  const[res,setRes]=useState("");
  const[save,setSave]=useState(JSON.parse(localStorage.getItem("match")) || []);
  const[state,setState]=useState(true);

  useEffect(() => {
  localStorage.setItem("match", JSON.stringify(save));
  }, [save]);

  const choices=["rock","paper","scissors"];
  const images={
    rock:"/images/rock.png",
    paper:"/images/paper.png",
    scissors:"/images/scissors.png"
  };
  function playGame(playerSelection){
   setSrc1(images[playerSelection]);
   setState(false);
   const shuffleInterval=setInterval(()=>{
    const computerSelection=choices[Math.floor(Math.random()*choices.length)];
    setSrc2(images[computerSelection]);
   },50);
   setTimeout(()=>{
    clearInterval(shuffleInterval);
    const computerSelection=choices[Math.floor(Math.random()*choices.length)];
    setSrc2(images[computerSelection]);
    const result=getResult(playerSelection,computerSelection);
    setRes(result);
    saveResult(playerSelection,computerSelection,result);
    setState(true);
   },2000);
   setTimeout(() => {
    setSrc1("/images/choose.png");
    setSrc2("/images/random.png");
    setRes("");
   }, 4000);
  }
  function getResult(player,computer){
    if(player===computer)return"Draw";
    else if(
      (player==="rock" && computer==="scissors")||
      (player==="paper" && computer==="rock")||
      (player==="scissors" && computer==="paper")
    ){
    return "Win";
    }
    else return "Lose";
}
function saveResult(player,computer,result){
  setSave([...save,{player,computer,result}]);
}
let winCount=save.filter((match)=>match.result==="Win").length;
let loseCount=save.filter((match)=>match.result==="Lose").length;
let drawCount=save.filter((match)=>match.result==="Draw").length;
  return (
    <div className="App">
      <h2>Rock Paper Sciccors Game</h2>
      <Container maxWidth="lg">
        <div className='upper-bar'>
          <div className='buttons'>
            <button onClick={()=>{playGame("rock")}} disabled={!state?true:false}>
              <img src="/images/rock.png"/>
              Rock
              </button>
              <button onClick={()=>{playGame("paper")}} disabled={!state?true:false}>
              <img src="/images/paper.png"/>
              Paper
              </button>
              <button onClick={()=>{playGame("scissors")}} disabled={!state?true:false}>
              <img src="/images/scissors.png"/>
              Scissors
              </button>
          </div>
          <div className='result'>{res}</div>
        </div>
        <div className='game-container'>
          <div className='choice-container'>
            <h2>You</h2>
            <img src={src1}/>
          </div>
          <div className='versus'>Versus</div>
          <div className='choice-container'>
            <h2>Computer</h2>
            <img src={src2}/>
          </div>
        </div>
        <div className='history-container'>
          {save.length>0?(
            <>
            <table>
              <caption>Match History</caption>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Your Choice</th>
                  <th>computer's Choice</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                {save.map((s, index) => <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{s.player}</td>
                  <td>{s.computer}</td>
                  <td>{s.result}</td>
                </tr>
                )}
              </tbody>
            </table><div className='stats'>
                <div>Win<span>{winCount}</span></div>
                <div>Lose<span>{loseCount}</span></div>
                <div>Draw<span>{drawCount}</span></div>
              </div>
              </>
          ):""
          }
          </div>
        <div className='reset-container'>
          {save.length>0?(<button className='reset-btn' onClick={()=>{
            setSave([]);
          }}>
            Reset Score
          </button>):""
}
        </div>
      </Container>
    </div>
  );
}

export default App;
