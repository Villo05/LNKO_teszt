import { lnko } from "../fuggvenyek.js";

function lnkoTeszt(){
    let a = 18;
    let b = 3;
    let eredmeny = lnko(18,3);
    console.assert(eredmeny === 3, `${a}, ${b}, elvart:3, kapott ${eredmeny}`);

/* a nem többszöröse a b-nek, de az lnko>1 24,18*/ 
/* lnko = 1, de egyik szám sem prím, relatív prímek */
/* két prím */
/* két azonos prím */
/* két negatív prím */
/* egyik pozitív, másik negatív */  
}




lnkoTeszt();