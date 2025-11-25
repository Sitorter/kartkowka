let books = [

    { title: "Władca Pierścieni", author: "J.R.R. Tolkien", year: 1954, available: true, rating: 5 },

    { title: "1984", author: "George Orwell", year: 1949, available: false, rating: 5 },

    { title: "Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true, rating: 5 },

    { title: "Folwark zwierzęcy", author: "George Orwell", year: 1945, available: true, rating: 4 },

    { title: "Duma i uprzedzenie", author: "Jane Austen", year: 1813, available: false, rating: 4 },

    { title: "Harry Potter", author: "J.K. Rowling", year: 1997, available: true, rating: 5 },

    { title: "Miasteczko Twin Peaks", author: "Mark Frost", year: 1990, available: true, rating: 3 }

];

for ( var i = 0; i < books.length; i++ ) {
    if (books[i].available) {
        console.log(`Tytuł: ${books[i].author} Rok: ${books[i].year}`);
    }
}

let dostepne =0;
let niedostepne = 0;

for ( var i = 0; i < books.length; i++ ){
    if (books[i].available) {
        dostepne++;
    }
    if (!books[i].available) {
        niedostepne++;
    }
}

console.log("Dostepne: " + dostepne);
console.log("Niedostepne: " + niedostepne);

let searchAuthor = "george orwell";

let searchCount = 0;

while (searchCount < books.length) {
    if (books[searchCount].author.toLowerCase().toString() == searchAuthor.toLowerCase()) {
        console.log();
        console.log("Autor: "+books[searchCount].author);
        console.log("Rok: "+books[searchCount].year);
        console.log("Tytul: "+books[searchCount].title);

    }

    searchCount++;
}

for ( var i = 0; i < books.length; i++ ){
    if (books[i].year < 1950) {
        console.log();
        console.log(`Tytuł: ${books[i].author} Rok: ${books[i].year}`);
        console.log("Klasyka");
    }

}
for ( var i = 0; i < books.length; i++ ){

    if (books[i].year >= 1950 && books[i].year < 1990) {
        console.log();
        console.log(`Tytuł: ${books[i].author} Rok: ${books[i].year}`);
        console.log("Stare wydanie");
    }

}
for ( var i = 0; i < books.length; i++ ){

    if (books[i].year >= 1990) {
        console.log();
        console.log(`Tytuł: ${books[i].author} Rok: ${books[i].year}`);
        console.log("Nowosc");
    }
}

var count = 0;
console.log("");
console.log("Top 3 Rekomendacje");
for ( var i = 0; i < books.length; i++ ){

        if (books[i].available && books[i].rating == 5) {
            console.log();
            console.log(`Tytuł: ${books[i].author} Rok: ${books[i].year}`);
            count++;
        }


        if (count == 3) {
            break;
        }
}

let searchCount2 = 0;

let oceny = 0;

let srednia;

let ksiakicount =0;


while (searchCount2 < books.length) {

    oceny += books[searchCount2].rating;
    srednia = oceny/books.length;


    searchCount2++;
}

console.log("Srednia ocen: "+srednia.toFixed(2));


let searchCount3 = 0;

while (searchCount3 < books.length) {

    if (books[searchCount3].rating > srednia) {
        ksiakicount++;
    }

    searchCount3++;
}

console.log("Liczba ocen powyzej sredniej: "+ksiakicount);


console.log("Zaawansowane szukanie")
console.log("Dostepne z minimalnym rokiem 1940 i minimalna ocena 4")
for ( var i = 0; i < books.length; i++ ){

    if (books[i].available && books[i].rating >= 4 && books[i].year >= 1940) {
        console.log();
        console.log(`Tytuł: ${books[i].author} Rok: ${books[i].year} Ocena ${books[i].rating}`);
    }

}


let Best = 0;
let pole = 0;
let srednie =0;
let wymaga = 0;

for ( var i = 0; i < books.length; i++ ){

    switch(books[i].rating) {
        case 5:
            Best++;
            break;
            case 4:
                pole++;
                break;
        case 3:
            srednie++;
            break;
            default:
                wymaga++;
                break;


    }

}
console.log();
console.log("Besttsellery: " + Best);
console.log("Polecane: " + pole);
console.log("Srednie: " + srednie);
console.log("Wymaga oceny: " + wymaga);

