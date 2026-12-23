Scrabble Score
Scrabble is a word game where players place letter tiles on a board to form words. Each letter has a value. A word's score is the sum of its letters' values.

Your task is to compute a word's Scrabble score by summing the values of its letters.

The letters are valued as follows:

| Letter | Value | | ---------------------------- | ----- | | A, E, I, O, U, L, N, R, S, T | 1 | | D, G | 2 | | B, C, M, P | 3 | | F, H, V, W, Y | 4 | | K | 5 | | J, X | 8 | | Q, Z | 10 |

For example, the word "cabbage" is worth 14 points:

3 points for C
1 point for A
3 points for B
3 points for B
1 point for A
2 points for G
1 point for E
Your task
Complete the function in the code editor so that it returns the answer. The tests call your function and check the value that it returns.

You can print values to check your work. Printed text shows with your results, but the tests do not check it.

Test cases
Lowercase letter
Input
word = "a"
Expected return value
1
Uppercase letter
Input
word = "A"
Expected return value
1
Valuable letter
Input
word = "f"
Expected return value
4


/**
 * @param {string} word
 * @return {number}
 */
function score(word) {
  let total=0;

  word=word.toUpperCase();

  for(let i of word){

    if ("AEIOULNRST".includes(i)){
      total=total+1;
    }
    else if("DG".includes(i)){
      total=total+2;
    }
    else if("BCMP".includes(i)){
      total=total+3;
    }
    else if("FHVWY".includes(i)){
      total=total+4;
      
    }
    else if("K".includes(i)){
      total=total+5;
    }
    else if("JX".includes(i)){
      total=total+8;
    }
    else if("QZ".includes(i)){
      total=total+10;
    }
  }
  return total;
  
}
