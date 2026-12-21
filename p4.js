/**
 * @param {number} number
 * @return {number}
 */
function eggCount(number) {
  let binary=number.toString(2);
  let count=0;

  for(let i of binary){
    if(i=="1"){
      count++;
    }
  }
  return count;
}
