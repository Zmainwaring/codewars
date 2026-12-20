//Clock shows h hours, m minutes and s seconds after midnight.

//Your task is to write a function which returns the time since midnight in milliseconds.

const past = (h, m, s) => 1000 * (3600 * h + 60 * m + s);