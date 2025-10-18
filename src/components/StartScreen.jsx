import "./StartScreen.css";

const StartScreen = ({ startGame }) => {
  return (
    <div className="start">
      <h1>Secret Word 🤫</h1>
      <p>Selecione a dificuldade e comece a jogar! 👇</p>
      <div className="difficulty-select">
        <button className="easy" onClick={() => startGame('easy')}>
          Fácil (5 vidas) 😊
        </button>
        <button onClick={() => startGame('normal')}>
          Normal (3 vidas) 😐
        </button>
        <button className="hard" onClick={() => startGame('hard')}>
          Difícil (2 vidas) 😈
        </button>
      </div>
    </div>
  );
};

export default StartScreen;