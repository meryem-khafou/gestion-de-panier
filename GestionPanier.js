const produit = document.querySelector("#nomProduit");
const quantite = document.querySelector("#qte");
const button = document.querySelector("#ajout");
const tot = document.body.querySelector("#total");
tot.innerText = "Panier vide";

let panier=[];
button.addEventListener("click",ajouterProduit);
function ajouterProduit(){
  if(produit.value ==="" || quantite.value ===""){
    alert("entrer tout les champs !");
    return;
  }
  const ul=document.body.querySelector("#produits");
  const list = document.createElement("li");
  const spanQte = document.createElement("span");
  spanQte.innerText = quantite.value;
  const item = { 
   nom: produit.value, 
   quantite: Number(quantite.value) 
  };
  panier.push(item);
  total();
  
  list.innerText = produit.value + " - Quantite : ";
  let qte = Number(quantite.value);//pour que js ne fait pas une concatenation
  produit.value = "";
quantite.value = "";
  list.appendChild(spanQte);
  


  ul.appendChild(list);

  const supbuton=document.createElement("button");
  supbuton.textContent = "supprimer";
  list.appendChild(supbuton);
 supbuton.addEventListener("click",()=>{
    const index = panier.indexOf(item); // position du produit
    panier.splice(index, 1);           // supprimer du tableau
    list.remove();                      // supprimer du DOM
    total(); 
 })
  
 const butplus = document.createElement("button");
 butplus.textContent="+";
 list.appendChild(butplus);
 const butmoins = document.createElement("button");
 butmoins.textContent="-";
 list.appendChild(butmoins);
 butplus.addEventListener("click",()=>{
   qte++;
   spanQte.innerText=qte;
   item.quantite = qte;

    total();
 });
 butmoins.addEventListener("click",()=>{
  if(qte > 0){
    qte--;
    spanQte.innerText = qte;
    item.quantite = qte;

    total();
  }
  
});

}



function total(){
 
  if(panier.length === 0){
  tot.innerText = "Panier vide";
  return;
}
 let s=0 ;
  for(let i=0 ;i<panier.length;i++){
   s+= panier[i].quantite ;
  }
  tot.innerText = s;

}


