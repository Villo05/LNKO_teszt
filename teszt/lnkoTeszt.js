import { lnko } from "../fuggvenyek.js";

function lnkoTeszt(){
    let a = 18;
    let b = 3;
    let eredmeny = lnko(18,3);
    console.assert(eredmeny === 3, `${a}, ${b}, elvart:3, kapott ${eredmeny}`);



    /* a nem többszöröse a b-nek, de az lnko>1 24,18
a = 18;
b = 3;
eredmeny = lnko(a,b);
console.assert(
    eredmeny === 3,
    `${a}, ${b}, elvart:3, kapott ${eredmeny}`,
    "Az a nem többszöröse b-nek, de az lnko>1");*/

/* lnko = 1, de egyik szám sem prím, relatív prímek 
a = 1;
b = 1;
eredmeny = lnko(a,b);
console.assert(
    eredmeny === 1,
    `${a}, ${b}, elvart:1, kapott ${eredmeny}`,
    "egyik szám sem prím");*/

/* két prím 
a = 2;
b = 1;
eredmeny = lnko(a,b);
console.assert(
    eredmeny === 4,
    `${a}, ${b}, elvart:4, kapott ${eredmeny}`,
    "Az a nem többszöröse b-nek, de az lnko>1");*/

/* két azonos prím 
a = 7;
b = 7;
eredmeny = lnko(a,b);
console.assert(
    eredmeny === 7,
    `${a}, ${b}, elvart:7, kapott ${eredmeny}`,
    "Az a nem többszöröse b-nek, de az lnko>1");*/

/* két negatív prím 
a = -3;
b = -7;
eredmeny = lnko(a,b);
console.assert(
    eredmeny === 3,
    `${a}, ${b}, elvart:3, kapott ${eredmeny}`,
    "Az a nem többszöröse b-nek, de az lnko>1");*/

/* egyik pozitív, másik negatív  
a = 7;
b = 3;
eredmeny = lnko(a,b);
console.assert(
    eredmeny === 3,
    `${a}, ${b}, elvart:3, kapott ${eredmeny}`,
    "Az a nem többszöröse b-nek, de az lnko>1");
*/
}





lnkoTeszt();

function lnkoTeszt2(){
    const tesztEsetLista = [
        {
            a:18,
            b:24,
            vart:6,
            szoveg:"Az a többszöröse b-nek"
        },
        {
            a:1,
            b:1,
            vart:3,
            szoveg:"lnko = 1, de egyik szám sem prím, relatív prímek"
        },
        {
            a:2,
            b:3,
            vart:3,
            szoveg:"két prím"
        },
        {
            a:3,
            b:3,
            vart:3,
            szoveg:"két azonos prím"
        },
        {
            a:-3,
            b:-2,
            vart:3,
            szoveg:"két negatív prím"
        },
        {
            a:18,
            b:-3,
            vart:3,
            szoveg:"egyik pozitív, másik negatív"
        },
    ]

    for (let index = 0; index < tesztEsetLista.length; index++){
        let eredmeny = lnko(tesztEsetLista[index].a, tesztEsetLista[index].b);
        console.assert(
            eredmeny === tesztEsetLista[index].vart,
            `${tesztEsetLista[index],a}, ${tesztEsetLista[index].b}, elvart:3, kapott ${eredmeny}`,
            tesztEsetLista[index].szoveg,    
        );
    }

    
    console.log("Minden teszt lefutott")
}

lnkoTeszt2();