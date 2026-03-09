let bagItems;

onLoad();

function onLoad(){
 let bagItemsStr = localStorage.getItem('bagItems');
 bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
displayItemsOnHomePage();
displaybagIcon()
}





function addToBag(itemId){
  bagItems.push(itemId);
  localStorage.setItem('bagItems', JSON.stringify(bagItems))
  displaybagIcon()
}


function displaybagIcon(){
  let bagItemCountElement = document.querySelector('.bagItemCount');
  if(bagItems.length > 0){
    bagItemCountElement.style.visibility ="visible";
    bagItemCountElement.innerHTML = bagItems.length;
  }
  else{
    bagItemCountElement.style.visibility ="hidden";
  }
  
}

function displayItemsOnHomePage(){
  let itemsConatinerElement =  document.querySelector('.items-container')
  if(!itemsConatinerElement){
    return;
  }
let innerHtml = '';
items.forEach(item =>{

  innerHtml += `<div class="item-container">
        <img class="item-image" src="${item.image}" alt="item image">
        <div class="rating">
         ${item.rating.stars} ⭐ | ${item.rating.count}
        </div>
        <div class="company-name">${item.company}</div>
        <div class="item-name">${item.item_name}</div>
        <div class="price">
          <span class="current-price">Rs ${item.current_price}</span>
          <span class="org-price">${item.original_price}</span>
          <span class="discont">(${item.discount}% Off)</span>
        </div>
        <button class="btn-add-bag" onclick="addToBag(${item.id})">Add to Bag</button>
      </div>`
})

itemsConatinerElement.innerHTML = innerHtml
}
