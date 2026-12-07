//You get an array of numbers, return the sum of all of the positives ones.

//Note
//If there is nothing to sum, the sum is default to 0.
function positiveSum(arr) {
   return arr.reduce((a,b)=> a + (b > 0 ? b : 0),0);
}