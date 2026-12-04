//Write a function which calculates the average of the numbers in a given array.

//Note: Empty arrays should return 0.

const find_average = array => array.reduce((acc, curr) => acc + curr, 0) / array.length || 0;
