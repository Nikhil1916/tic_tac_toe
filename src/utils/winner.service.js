export const getWinner = (turn) => {
    console.log(turn);
  let winner = null;

  const board = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];

  for (let i = 0; i < turn.length; i++) {
    const { square } = turn[i];
    const { player } = turn[i];
    board[square["rowIdx"]][square["colIdx"]] = player;
  }

  for (let i = 0; i < winningCombination.length; i++) {
    const [a, b, c] = winningCombination[i];
    if (
      board[a[0]][a[1]] &&
      board[a[0]][a[1]] == board[b[0]][b[1]] &&
      board[a[0]][a[1]] == board[c[0]][c[1]]
    ) {
      winner = board[a[0]][a[1]];
      break;
    }
  }

  return winner;
};

const winningCombination = [
  //rows
  [
    [0, 0],
    [0, 1],
    [0, 2],
  ],
  [
    [1, 0],
    [1, 1],
    [1, 2],
  ],
  [
    [2, 0],
    [2, 1],
    [2, 2],
  ],

  //columns
  [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  [
    [0, 1],
    [1, 1],
    [2, 1],
  ],
  [
    [0, 2],
    [1, 2],
    [2, 2],
  ],

  //diagnals
  [
    [0, 0],
    [1, 1],
    [2, 2],
  ],
  [
    [0, 2],
    [1, 1],
    [2, 0],
  ],
];
