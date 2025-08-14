const boton = document.getElementById("boton");
const palabra = document.getElementById("input").value;
const input = document.getElementById("input");

boton.addEventListener("click", () => {

    const node = document.createElement("li");
    node.textContent = palabra;
    
    document.getElementById("li").appendChild(node);
    
    const textnode = document.createTextNode(palabra);
    node.appendChild(textnode);
    
    
});
