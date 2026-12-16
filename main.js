alert("Bienvenido al tp 2");
//Se tiene que buscar los productos faltantes de stock para hacer un nuevo pedido
const productovalido = "Notebook"
let intentos = 0 ;
let disponible = false;
let i = 3;
while(intentos < 3 && !disponible)
{
    let producto = prompt("Ingrese productos a verificar, tiene " + i +" intentos");
        if  (producto == productovalido) 
        {
            disponible= true;
            console.log("producto faltante de stock");
        } else {
            intentos++;
            i--;
            console.log("el producto no tiene faltante de stock");
        }

}