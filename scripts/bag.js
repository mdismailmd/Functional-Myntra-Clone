let BagItemObject;

onLoad();


function onLoad(){
  loadBagItemObject();
  displaybagItems();
  displayBagSummary();
}

function displayBagSummary(){
  let bagSummaryElement = document.querySelector('.bag-summary')

  let totalItem=BagItemObject.length
  let totalMrp=0;
  let totaldiscount =0;


 BagItemObject.forEach(bagItem =>{
  totalMrp += bagItem.original_price;
  totaldiscount += bagItem.original_price-bagItem.current_price
 })

 let finalpayment = totalMrp- totaldiscount + 99;

  bagSummaryElement.innerHTML = `<div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalItem} Items) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">₹ ${totalMrp}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">₹ ${totaldiscount}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">₹ 99</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">₹ ${finalpayment}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>`
}

function loadBagItemObject(){
  
 BagItemObject = bagItems.map(itemId =>{
    for(let i=0; i<items.length; i++){
      if(itemId == items[i].id){
        return items[i]
      }
    }
  })
  console.log(BagItemObject)
}


function displaybagItems() {
  

  let containerelement = document.querySelector('.bag-items-container')
  let innerHtml = '';

  BagItemObject.forEach(bagItems =>{
    innerHtml += genrateItemHtml(bagItems)
  })

  containerelement.innerHTML= innerHtml
}

function removefrombag(itemId){
  bagItems = bagItems.filter(bagItemId => bagItemId !== itemId);
  localStorage.setItem('bagItems',JSON.stringify(bagItems))
  loadBagItemObject();
  displaybagIcon();
  displaybagItems();
  displayBagSummary();
}
function genrateItemHtml(item){
return `
  
            <div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}">
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">${item.item_name}</div>
              <div class="price-container">
                <span class="current-price">${item.current_price}</span>
                <span class="original-price">${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period}</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item. delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick="removefrombag(${item.id})">X</div>
          </div>
          `;
}