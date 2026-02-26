document.addEventListener("DOMContentLoaded", () => {
    // Hämtar element från HTML-dokumentet
    const dice1 = document.querySelector(".dice-1"); //Första tärningen
    const dice2 = document.querySelector(".dice-2");// andra tärningen
    const diceSum = document.querySelector(".dice-sum");//summan av de två tärningarna
    const totalPoints = document.querySelector(".total-points");//visa total poäing
    const knockoutSelect = document.getElementById("knockout-number");// knockout nummer
    const btnRoll = document.querySelector(".btn-roll");// knapp för rulla tärningar
    const btnReset = document.querySelector(".btn-reset");// knapp för återstäla spelet

    let totalScore = 0; //total poäng börja med null
    let gameOver = false;// variabel för att avgör om spelet är over

    // function för rulla träningar
    function rollDice() {
        if (gameOver) return; // Om spelet är över, gör inget mer

        const num1 = Math.floor(Math.random() * 6) + 1; //Genererar en slumpmässig nummer mellan 1 och 6
        const num2 = Math.floor(Math.random() * 6) + 1; //Genererar en slumpmässig nummer mellan 1 och 6
        const sum = num1 + num2; //summan av de två tärningarna
        const knockoutNumber = parseInt(knockoutSelect.value); // Hämtar knockout-numret som användaren har valt

        // visa dicesbilderna baserat på slumpmässiga nummer
        dice1.src = `bilder/dice${num1}.png`;
        dice2.src = `bilder/dice${num2}.png`;
        diceSum.textContent = sum;// visar summan av träningarna
        
        // Kontrollera om summan matchar knockout-numret
        if (sum === knockoutNumber) {
            totalPoints.textContent = "Game Over!\n You rolled knockout number...";
            gameOver = true; // Spelet slutar här

        } else {
            totalScore += sum; // Lägga till summan till totalpoänge
            
            totalPoints.textContent =  `total score: ${totalScore}`;//visa total poäng på skärmen
        }
    }
    // Funktion för att återställa spelet
    function resetGame() {
        dice1.src = "bilder/dice1.png";
        dice2.src = "bilder/dice1.png";
        diceSum.textContent = "0";
        totalPoints.textContent = "total score: 0";
        totalScore = 0;
        gameOver = false;
    }



    // Hämtar element för att visa vald knockout-number text på kärmen
    const diceNumberText = document.querySelector(".dice-number");

    // Uppdatera när start också
    diceNumberText.textContent = `Your knockout number is: ${knockoutSelect.value}...Roll the dices`;

   // Lyssnar på ändringar i knockout-numret och uppdaterar texten
   knockoutSelect.addEventListener("change", () => { 
    diceNumberText.textContent = `Your knockout number is: ${knockoutSelect.value}...Roll the dices`;
    resetGame();  //Återställer spelet när knockout-numret ändras
    });
    

    // Lägger till eventlyssnare på knapparna
    btnRoll.addEventListener("click", rollDice); // Kallar på rollDice-funktionen när "Roll"-knappen klickas
    btnReset.addEventListener("click", resetGame); // Kallar på resetGame-funktionen när "Reset"-knappen klickas
});





