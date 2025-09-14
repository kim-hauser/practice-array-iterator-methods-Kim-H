/*
Task 1: Using forEach()
1. Create an array of five of your favorite cities.
2. 3. Use forEach( ) to log each city name to the console in uppercase.
Submit the output format by adding comments to the code.
Task 2: Transforming with map()
1. Create an array called numbers with the numbers 1-5.
2. Use map( ) to create an array where each number is squared. Call this array
squares.
3. Log the new array.
4. Submit the output by adding comments to the code.
Task 3: Filtering with filter()
1. Create an array called scores containing the numbers 85, 42, 90, 75, 30, and
100.
2. Use filter ( ) to create a new array containing only the scores greater than or
equal to 80. Call this array highScores.
3. Log the new array.
4. Submit the output by adding comments to the code.
1
Task 4: Finding with find() and findIndex()
1. Create an array called favoriteFood that contains a list of your favorite
dishes. Try to add 5 or 6 elements.
2. 3. Use find() to locate the first food with more than 4 letters.
Use findIndex( ) to find the index of that fruit.
*/

//Task 1:

const cities = ["Arnold","Barnhart","Crystal City","De Soto","Festus"];
const upperCasedCities = [];

cities.forEach(city => {
    upperCasedCities.push(city.toUpperCase()); //iterates through each city, then transforms to uppercase.
});

console.log(upperCasedCities); //creates the new array

//Task 2: 

const numbers = [1, 2, 3, 4, 5]; 
let squares = numbers.map(num => num * num);
console.log(squares);

//Task 3:

const scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);

//Task 4: 
favoriteFood =["Eggs","Steak","Yogurt","Tacos","Bread"];
foundFavorite = favoriteFood.find(food => food.length > 4);
console.log(foundFavorite);
foundFavoriteIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(foundFavoriteIndex);