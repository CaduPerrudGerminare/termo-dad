import "./VirtualKeyboard.css";

const VirtualKeyboard = ({ onLetterClick, guessedLetters, wrongLetters }) => {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  const isLetterUsed = (letter) => {
    return guessedLetters.includes(letter.toLowerCase()) || 
           wrongLetters.includes(letter.toLowerCase());
  };

  return (
    <div className="virtual-keyboard">
      {rows.map((row, i) => (
        <div key={i} className="keyboard-row">
          {row.map((letter) => (
            <button
              key={letter}
              onClick={() => onLetterClick(letter)}
              disabled={isLetterUsed(letter)}
              className={isLetterUsed(letter) ? 'used' : ''}
            >
              {letter}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;