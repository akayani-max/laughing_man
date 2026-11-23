## how is hangman played IRL?

1. draw starting point
2. pick a word--> a list of possible words then save one of them into a variable
3. draw dashes--> 1 dash for each letter in the word
    a. for loop?
4. guess time
    a. give an input --> letter
    b. check if the letter is in the string
        a. if its in the string, replace dash with the letter
        b. if not in the string, draw the next step
        c. no matter, keep track of guesses user did
            a. dont let same guess more then 1
            b. dont let user guess blank
4. game ends
    a. if they guess the whole word--> game ends--> you win
    b. if the full body drawn, game ends, you lose