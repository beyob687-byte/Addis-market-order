  export function withVat(amount, vatRate=0.15){
     const amountVat = amount * vatRate
     return amount + amountVat
 }
 export function format(amount){
     return `ETB ${amount.toFixed(2)}`
 }