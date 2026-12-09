//Kids drink toddy.
//Teens drink coke.
//Young adults drink beer.
//Adults drink whisky.
//Write a function that receives age, and returns what they drink.

//Rules:

//Children under 14 old.
//Teens under 18 old.
//Young under 21 old.
//Adults have 21 or more.

function peopleWithAgeDrink(age){
	if(age < 14)
		drink = 'toddy';
	else if(age < 18)
		drink = 'coke'
	else if(age < 21)
		drink = 'beer';
	else if(age => 21)
		drink = 'whisky';

	return 'drink ' + drink;
}