// CRUDS PRODUCT BY JS
// get inputs
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category"); 
let submitCreate = document.getElementById("submit");
let mood = 'create';
let tmp;
// get total
// The function getTotal() calculates the final total (price + taxes + ads − discount)
function getTotal(){
    if(price.value != ""&& taxes.value != "" && ads.value != "" ){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.value = `total : ${result}`;
        total.dataset.value = result;
        total.style.background = "#040";
    }else{
        total.value = `total :`;
        total.dataset.value = ""; 
        total.style.background = "#08a8ee";
    }
}
// create product && local storage
// The function creates a new product (with multiple copies if needed), saves it in Local Storage, and updates the displayed product list.
let dataProduct;
if(localStorage.products != null){
    dataProduct = JSON.parse(localStorage.products)
}else{
    dataProduct = [];
}
// create
// The event handler for the "Create" button validates input fields, creates a new product object, adds it to the product list (handling multiple counts if specified), saves the updated list to Local Storage, and refreshes the displayed list.
submitCreate.onclick = function(){
    // The function checks if required fields are filled and if the total is calculated before creating or updating a product.
    if(title.value.trim() === "" || price.value.trim() === "" || category.value.trim() === ""){
        alert("Please fill required fields!");
        return;
    }
    // Ensure total is calculated
    if(total.dataset.value === "" || isNaN(total.dataset.value)){
        alert("Please calculate total first!");
        return;
    }
    // Limit count to a maximum of 100
        if(count.value > 100){
        alert("Count can't be more than 100");
        return;
    }
    let countValue = count.value && +count.value > 0 ? +count.value : 1;
    let newProduct = {
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.dataset.value,
        count:countValue,
        category:category.value.toLowerCase(),
    };
    if(mood === 'create'){    
        if(newProduct.count > 1){
            for(let i = 0; i < newProduct.count; i++){
                dataProduct.push(newProduct);
            }
        }else{
            dataProduct.push(newProduct);
        }
    }else{
        dataProduct[tmp] = newProduct;
        mood = 'create';
        submitCreate.innerHTML = 'Create';
        count.style.display = 'block';
    }

    localStorage.setItem('products', JSON.stringify(dataProduct));
    clearData();
    showData();
}
// clear inputs
// The function clearData() resets all input fields to their default empty state.
function clearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.value = '';
    total.dataset.value = '';
    count.value = '';
    category.value = '';
}
// read
// The function showData() displays all products in an HTML table, including options to update or delete each product.
// console.log(dataProduct);
function showData(){
    getTotal();
    let table = '';
    for(let i = 0; i < dataProduct.length; i++){
        if (!dataProduct[i]) continue;
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${dataProduct[i].title}</td>
            <td>${dataProduct[i].price}</td>
            <td>${dataProduct[i].taxes}</td>
            <td>${dataProduct[i].ads}</td>
            <td>${dataProduct[i].discount}</td>
            <td>${dataProduct[i].total}</td>
            <td>${dataProduct[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">Update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
        </tr>`
    }
    document.getElementById('tbody').innerHTML = table;
    let  btnDeleteAll = document.getElementById('deleteAll');
    if(dataProduct.length > 0){
        btnDeleteAll.innerHTML = `<button onclick="deleteALL()" class="btnhover">Delete All(${dataProduct.length})</button>`
    }else{
        btnDeleteAll.innerHTML = '';
    }
}
    showData();
// delete
// The function deleteData(i) removes a specific product from the list based on its index and updates Local Storage and the displayed list.
function deleteData(i){
    dataProduct.splice(i,1);
    localStorage.products = JSON.stringify(dataProduct)
    showData();
}
// delete all
function deleteALL(){
    localStorage.clear();
    dataProduct.splice(0);
    showData();
}
// count
// update
// The function updateData(i) populates the input fields with the data of a specific product for editing,
// removes that product from the list, and updates the displayed list.
function updateData(i) {
    title.value = dataProduct[i].title;
    price.value = dataProduct[i].price;
    taxes.value = dataProduct[i].taxes;
    ads.value = dataProduct[i].ads;
    discount.value = dataProduct[i].discount;
    category.value = dataProduct[i].category;
    getTotal();
    count.style.display = "none";
    submitCreate.innerHTML = "update";
    mood = "update";
    tmp = i;
    scroll({
        top:0,
        behavior:"smooth",
    });
}
// search
// search mood
// The function getSearchMood(id) sets the search mode (by title or category) based on the clicked button,
// updates the search input placeholder, and refreshes the displayed product list.
let searchMood = "title";
function getSearchMood(id){
    let search = document.getElementById("search");
    if(id == 'searchTitle'){
        searchMood = "Title";
    }else{
        searchMood = "Category";
    }
    search.placeholder = 'Search By ' + searchMood; 
    search.focus();
    search.value = '';
    showData();
}
// search data
// the function searchData(value) filters and displays products based on the search input and the selected search mode (title or category).
function searchData(value){
    let table = '';
    for(let i = 0; i < dataProduct.length; i++){
        if(searchMood == 'Title'){
            if(dataProduct[i].title.includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i+1}</td>
                    <td>${dataProduct[i].title}</td>
                    <td>${dataProduct[i].price}</td>
                    <td>${dataProduct[i].taxes}</td>
                    <td>${dataProduct[i].ads}</td>
                    <td>${dataProduct[i].discount}</td>
                    <td>${dataProduct[i].total}</td>
                    <td>${dataProduct[i].category}</td>
                    <td><button onclick="updateData(${i})" id="update">Update</button></td>
                    <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
                </tr>`
            }
        }else{
            if(dataProduct[i].category.includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i+1}</td>
                    <td>${dataProduct[i].title}</td>
                    <td>${dataProduct[i].price}</td>
                    <td>${dataProduct[i].taxes}</td>
                    <td>${dataProduct[i].ads}</td>
                    <td>${dataProduct[i].discount}</td>
                    <td>${dataProduct[i].total}</td>
                    <td>${dataProduct[i].category}</td>
                    <td><button onclick="updateData(${i})" id="update">Update</button></td>
                    <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
                </tr>`
            }
        }
    }
    document.getElementById('tbody').innerHTML = table;
}
// clean data
