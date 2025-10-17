let x;
x = 5;
console.log(x);
const y = 5 ;
y = 8;
console.log(y);
var z; 

x = 5; 
console.log(x);
console.log(typeof x);
x = 2.3; 
console.log(x);
console.log(typeof x);
x = "da"; 
console.log(x);
console.log(typeof x);
x = true;
console.log(x);
console.log(typeof x);


x = x + 1;
x += 1;


let p = 5;


console.log(p++);
console.log(p);

z = "5";


let adevarat = true;
let fals = false;


console.log(x > y);
console.log(x < y);


console.log(x >= y);
console.log(x <= y);


console.log(x == y);
console.log(x === z);


console.log(x != y);


console.log(adevarat || fals);
console.log(adevarat && fals);
console.log(adevarat + adevarat + adevarat == 3);


console.log(x == 5 && y == 3);
console.log(x == 5 && y == 5);


console.log(x == 5 || y == 5);
console.log(x == 3 || y == 3);


console.log(adevarat ? "da" : "nu");
console.log(fals ? "da" : "nu");


if (x == 5) console.log("x este egal cu 5");
if (x == 3) console.log("x este egal cu 3");


if (adevarat == true) console.log("Am intrat in if");
if (adevarat != true) console.log("Si aici am intrat in if");


if (adevarat) console.log("Chiar am intrat in if");


if (!adevarat) console.log("Oare am intrat in if?");


if (x == 5) if (y == 3) console.log("x este egal cu 5 si y este egal cu 3");


if (x == 5) console.log("x este egal cu 5");
else console.log("x nu este egal cu 5");


if (x == 5) {
  console.log("x este egal cu 5");
} else if (y == 3) {
  console.log("x nu este egal cu 5, dar y este egal cu 3");
} else {
  console.log("x nu este egal cu 5 si nici y nu este egal cu 3");
}


let zi = "sambata";
switch (zi) {
  case "sambata":
  case "duminica":
    console.log("Weekend wow");
    break;
  default:
    console.log("Nu e weekend naspa");
}

let contor = 0;


while (contor > 5) {
  console.log(contor);
  contor++;
}


contor = 0;
do {
  console.log(contor);
  contor++;
} while (contor < 5);
console.log(contor);


contor = 0;
for (contor; contor < 5; contor++) {
  console.log(contor);
}


for (let i = 0; i < 5; i++) {
  console.log(i);
}


const string = "The revolution will not be televised.";
console.log(string);


const stringNou = string;
console.log(stringNou);


const sgl = "Single quotes";
const dbl = "Double quotes";
console.log(sgl);
console.log(dbl);


console.log("Numarul meu este " + x);


const greeting = `Hello,`;
const yourName = "Sorin"
  console.log(greeting + yourName);
console.log(greeting + " " + yourName);


console.log("Numele meu are " + yourName.length + " litere");


console.log(`Numarul meu este ${x}`);


console.log(`Hello, ${yourName}`);


const betterGreeting = `Hello, ${yourName}! Ce mai faci?`;
console.log(betterGreeting);


const arr = [];


const nume = ["Ramon", "Daria", "Ramona", "Dorin"];


console.log(nume[4]);


console.log(nume[0]);
console.log(nume[1]);
console.log(nume[2]);
console.log(nume[3]);


console.log(nume.length);


for (let i = 0; i < nume.length; i++) {
  console.log(nume[i]);
}


nume.push("Irina");
console.log(nume[4]);


nume.pop();
console.log(nume[4]);


function afisareNume(nume) {
  console.log("Hello, " + nume);
}


afisareNume("Mihai");
afisareNume("DuduCuRosu");


for (let i = 0; i < nume.length; i++) afisareNume(nume[i]);



function suma(a, b) {
  let rezultat;
  rezultat = a + b;
  return rezultat;
}


let rez = suma(10, 30);
console.log(rez);
console.log(suma(10, 30));


let n = 15;
let m = 25;


console.log("Suma celor doua valori este: " + suma(n, m));


const sumaArrow = (a, b) => {
  return a + b;
};


console.log(sumaArrow(n, m));


if (nume.match("^[0-9]$")) {
  console.log("Numele introdus contine cifre");
} else {
  console.log("Ai introdus numele cu succes");
}



let dataCurenta = Date.now();
let variabilaDeData = new Date("December 17, 1995 03:24:00");
let variabilaDeAltaData = new Date("1995-12-17T03:24:00");


console.log(dataCurenta.getMonth());
console.log(dataCurenta.getMilliseconds());


console.log(dataCurenta);
console.log(variabilaDeData);
console.log(variabilaDeAltaData);



let obiect = {};


let masina = {
  marca: "CrocoMobil",
  culoare: "Verde",
  anFabricatie: 1996,
  asigurata: true,
  viteza: 10,
  motor: {
    motorizare: benzina,
    caiPutere: 170,
    producator: "Ford",
    esteAutomata: fals,
  },


  acceleratie: function () {
    viteza = viteza + 10;
  },


  frana: function () {
    viteza = 0;
  },
};


console.log(masina.marca);
console.log(masina.culoare);
console.log(masina.anFabricatie);
console.log(masina.asigurata);

masina.asigurata = false;
console.log(masina.asigurata);

masina.numeProprietar = "Liviu";

console.log(masina.viteza);

masina.acceleratie();
console.log(masina.viteza);


masina.frana();
console.log(masina.viteza);