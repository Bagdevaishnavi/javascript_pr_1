        // let pname = document.getElementById('p_name');
        // let qty = document.getElementById('qty');
        // let price = document.getElementById('price');
        // let total_price = document.getElementById('total_price');
        // let disc = document.getElementById('disc');
        // let final_amount = document.getElementById('final_amount');

        // pname.innerText = prompt("Enter Product Name");
        // qty.innerText = prompt("Enter Product Qty");
        // price.innerText += prompt("Enter Product Price");

        // total_price.innerText += qty.innerText * price.innerText;
        // disc.innerText = total_price.innerText * 0.10;
        // final_amount.innerText = total_price.innerText - disc.innerText;
        



let p_name = document.getElementById('p_name');
p_name.innerText = prompt("Enter product name");

let p_price = document.getElementById('p_price');
p_price.innerText = prompt("Enter product price");

let p_qty = document.getElementById('p_qty');
p_qty.innerText = prompt("Enter product qty");

let total_price = document.getElementById('total_price');
total_price.innerText = p_price.innerText * p_qty.innerText;

let disount = document.getElementById('Disount');
disount.innerText = total_price.innerText * 0.10;

let payble_amount = document.getElementById('payble_amount');
payble_amount.innerText = total_price.innerText - disount.innerText;