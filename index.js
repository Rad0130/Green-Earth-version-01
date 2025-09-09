const removeActive=()=>{
    const cataButtons=document.querySelectorAll('.btnCategory');
    cataButtons.forEach(btn=>{
        btn.classList.remove('active');
    })
}

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("tree-cards").classList.add("hidden");
  } else {
    document.getElementById("tree-cards").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};


const loadTrees=()=>{
    manageSpinner(true);
    fetch('https://openapi.programming-hero.com/api/plants')
    .then(res=>res.json())
    .then(data=>{
        removeActive();
        const btnClk=document.getElementById('allTrees');
        btnClk.classList.add('active');
        displayTrees(data.plants)
    })
}

const loadCategories=()=>{
    fetch('https://openapi.programming-hero.com/api/categories')
    .then(res=>res.json())
    .then(data=>displayCatagories(data.categories))
}

const loadCategoryTree=(id)=>{
    manageSpinner(true);
    fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then(res=>res.json())
    .then((data)=>{
        removeActive();
        const btnClk=document.getElementById(`catagory-${id}`);
        btnClk.classList.add('active');
        displayTrees(data.plants);
    })
}

const displayCatagories=(catagories)=>{
    const categorieContainer=document.getElementById('catagories');
    catagories.forEach(categorie=>{
        const categorieButton=document.createElement('div');
        categorieButton.innerHTML=`<button onclick="loadCategoryTree(${categorie.id})"   class="btnCategory my-1.5 w-full text-left pl-2 py-2 rounded-xl cursor-pointer" id="catagory-${categorie.id}">${categorie.category_name}</button>`;
        categorieContainer.appendChild(categorieButton);

    })
}


const displayTrees=(plants)=>{
    const treeCards=document.getElementById('tree-cards');
        treeCards.innerHTML='';
        plants.forEach((plant, index)=>{
            const modalId=`modal-${index}`;
            const card=document.createElement('div');
            card.innerHTML=`
            <div class="bg-white w-85 h-[614px] rounded-2xl shadow-md">
                    <div class="p-2 space-y-3.5">
                        <img class="w-full h-[390px] rounded-2xl" src="${plant.image}" alt="">
                        <h1 onclick="document.getElementById('${modalId}').showModal()" class="font-bold cursor-pointer">${plant.name}</h1>
                        <dialog id="${modalId}" class="modal">
                        <div class="modal-box max-w-xl h-[600px]">
                            <div class="space-y-3.5">
                                <h1 class="text-lg font-bold">${plant.name}</h1>
                                <img class="w-full h-71 rounded-xl" src="${plant.image}" alt="">
                                <h3><span class="font-bold">Category:</span> ${plant.category}</h3>
                                <h3><span class="font-bold">Price:</span> ${plant.price}</h3>
                                <p><span class="font-bold">Description:</span> ${plant.description}</p>
                                <div class="modal-action">
                                <form method="dialog">
                                    <button class="btn">Close</button>
                                </form>
                                </div>
                            </div>
                        </div>
                        </dialog>
                        <p class="text-[12px] h-[70px]">${plant.description}</p>
                        <div class="flex justify-between items-center">
                            <p class="bg-[#DCFCE7] px-2.5 rounded-3xl">${plant.category}</p>
                            <p>${plant.price}</p>
                        </div>
                        <button onclick='loadCart(${JSON.stringify(plant)})' class="bg-[#15803D] text-white w-full rounded-3xl py-1 cursor-pointer">Add to Cart</button>
                    </div>
                    
                </div>
            
            `;
            treeCards.appendChild(card);
        });
    manageSpinner(false);
};

let totalPrice=0;
const loadCart=(plant)=>{
    const totalPriceContainer=document.getElementById('total-price');
    totalPrice+=plant.price;
    totalPriceContainer.innerText=totalPrice;
    alert(`${plant.name} has been added to the cart`);
    const cartContainer=document.getElementById('cart-parent');
    const cart=document.createElement('div');
    cart.innerHTML=`
                    <div class="cart-div bg-[#F0FDF4] rounded-xl">
                        <div class="p-3 flex justify-between items-center">
                            <div>
                                <h3 class="font-bold">${plant.name}</h3>
                                <p>$${plant.price}</p>
                            </div>
                            <div>
                                <i onclick="deleteCart(this)" class="fa-solid fa-xmark bg-red-600 cursor-pointer"></i>
                            </div>
                        </div>
                    </div>
    `
    const total=document.getElementById('total');
    total.classList.remove('hidden');

    cartContainer.appendChild(cart);
}

const deleteCart=(icon)=>{
    const cartContainer=icon.closest('.cart-div');
    cartContainer.remove();
    totalPrice-=parseFloat(cartContainer.querySelector('p').innerText.slice(1));
    document.getElementById('total-price').innerText=totalPrice;
    if(totalPrice===0){
        document.getElementById('total').classList.add('hidden');
    }
}



loadTrees();
loadCategories();