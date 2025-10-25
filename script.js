var productName = document.getElementById("ProductName");
var productPrice = document.getElementById("ProductPrice");
var productCategory = document.getElementById("ProductCategory");
var productDes = document.getElementById("ProductDes");
var productImage = document.getElementById("ProductImage");
var productContainer;
if (localStorage.getItem("data") == null) {
  productContainer=[]
  
}
else {
  productContainer = JSON.parse(localStorage.getItem("data"));
  displayProduct();
}
var btnAdd = document.getElementById("btnAddUpdate");
let btnStatus = "Create";
let proId;
function ADDProduct() {
  if (!CheckInput()) {
    alert("you must fill data first");
    return;
  }
  var product = {
    name: productName.value,
    price: productPrice.value,
    category: productCategory.value,
    dscription: productDes.value,
    image: `Images/Products/${productImage.files[0].name}`,
  };
  if (btnStatus === "Create") {
    productContainer.push(product);
    console.log(product);
   
  } else {
    productContainer[proId] = product;
    btnAdd.innerHTML = "Add product";
    console.log(productContainer);
    btnStatus = "Create";
  }
  localStorage.setItem("data",JSON.stringify(productContainer)) 
  clearProduct();
  displayProduct();
}
function clearProduct() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDes.value = "";
}
function displayProduct() {
  var box = ``;
  for (var i = 0; i < productContainer.length; i++) {
    box += `<tr>
        <td>${i}</td>
        <td>${productContainer[i].name}</td>
        <td>${productContainer[i].price}</td>
        <td>${productContainer[i].category}</td>
        <td>${productContainer[i].dscription}</td>
        <td> <img
              src="${productContainer[i].image}"
              width="50"
              height="50"
              alt=""
            /></td>
            <td>
            <button class="btn btn-outline-warning" onclick="productEdit(${i})">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
          </td>
          <td>
            <button class="btn btn-outline-danger" onclick="DeleteProdct(${i})">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>`;
  }
  document.getElementById("tableBody").innerHTML = box;
}

function CheckInput() {
  if (
    (productName.value != "") &
    (productDes != "") &
    (productPrice != "") &
    (productCategory != "")
  )
    return true;
  else return false;
}
function DeleteProdct(index) {
  var confirmedDeleteed = confirm("Are You Sure you want to delete ??");
  if (confirmedDeleteed) {
    productContainer.splice(index, 1);
    localStorage.setItem("data") = JSON.stringify(productContainer)
    displayProduct();
  } else {
    alert("Delete Is Cansel");
  }
  
}
function productEdit(id) {
  productName.value = productContainer[id].name;
  productPrice.value = productContainer[id].price;
  productDes.value = productContainer[id].dscription;
  productCategory.value = productContainer[id].category;
  btnStatus = "Edit";
  proId = id;
  btnAdd.innerHTML = "Update";
}
function SearchProduct(SearchTerm) {
  var box = ``;
  for (var i = 0; i < productContainer.length; i++) {
    if (
      productContainer[i].name
        .toLowerCase()
        .includes(SearchTerm.toLowerCase()) == true ||
      productContainer[i].category
        .toLowerCase()
        .includes(SearchTerm.toLowerCase()) == true ||
      productContainer[i].dscription
        .toLowerCase()
        .includes(SearchTerm.toLowerCase()) == true
    ) {
      box += `<tr>
        <td>${i}</td>
        <td>${productContainer[i].name}</td>
        <td>${productContainer[i].price}</td>
        <td>${productContainer[i].category}</td>
        <td>${productContainer[i].dscription}</td>
        <td> <img
              src="${productContainer[i].image}"
              width="50"
              height="50"
              alt=""
            /></td>
            <td>
            <button class="btn btn-outline-warning" onclick="productEdit(${i})">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
          </td>
          <td>
            <button class="btn btn-outline-danger" onclick="DeleteProdct(${i})">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>`;
    }
    document.getElementById("tableBody").innerHTML = box;
  }
}
