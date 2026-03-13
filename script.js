    // generate a random number between 1 and 100

    let randomNumber = Math.floor(Math.random() *100)+1;
    // console.log(randomNumber);

    let attempts = 0;

    // Function to check users guess

    function checkGuess(){
        const guessInput = document.getElementById('guess');
        const feedback = document.getElementById('feedback');

        const userGuess = parseInt(guessInput.value)
        // console.log(guessInput);

        if(!userGuess || userGuess <1 || userGuess >100){
            feedback.textContent='Please enter a valid number between 1 and 100';
            return;
        }
attempts++;
        if(userGuess === randomNumber){
            feedback.textContent = `Congratulations you guessed the number ${attempts} attempts.`;
            feedback.style.color="Green";
        }else if(userGuess > randomNumber){
        feedback.textContent = `Too High! Try Again.`;
        feedback.style.color= "red";
        }else{
            feedback.textContent = `Too Low! Try Again.`;
            feedback.style.color="red";
        }
        
        // console.log("Number of attempts" , attempts);
    }

    // function to reset the game
    function resetGame(){
        randomNumber = Math.floor(Math.random() *100)+1;
        attempts = 0;
        document.getElementById('guess').value='';
        document.getElementById('feedback').textContent='';

    }