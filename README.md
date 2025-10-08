Pseudo Code

IF page is opened THEN
- assign rock, scissor, paper to numbers 1, 2, 3 for computer
- randomly select 1
ELSE
- randomly select 2
ELSE
- randomly select 3
ENDIF
WHILE computer choice has been selected allow user to choose rock, scissor, or paper
IF rock is chosen THEN
- check computers choice against users choice
- rock against rock returns TIE
- rock against paper returns LOSE
- rock against scissors returns WIN
IF paper is chosen THEN
- check computers choice against users choice
- paper against paper returns TIE
- paper against scissors returns LOSE
- paper against rock returns WIN
IF scissors is chosen THEN
- chck computers choice against users choice
- scissors against scissors returns TIE
- scissors against rock returns LOSE
- scissors against paper returns WIN
ENDIF

Update with ui
- Remove logic that plays five rounds
- Create 3 buttons for rock, scissors, and paper.
- Add event listener's that call playRound function, correctly connected to playerSelection.
- Add div to display results and change all console.log's into DOM.
- Display the score each round and anounce a winner of the game.

