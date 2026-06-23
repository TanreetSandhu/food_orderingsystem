const menuData = {
    Breakfast: [
        {name:"Aloo Paratha",price:50},
        {name:"Sandwich",price:40},
        {name:"Poha",price:35},
        {name:"Idli",price:45},
        {name:"Dosa",price:60},
        {name:"Upma",price:40}
    ],
    Lunch: [
        {name:"Rajma Rice",price:100},
        {name:"Dal Roti",price:80},
        {name:"Paneer",price:120},
        {name:"Veg Thali",price:150},
        {name:"Chole Rice",price:90},
        {name:"Mix Veg",price:110}
    ],
    Dinner: [
        {name:"Butter Chicken",price:180},
        {name:"Paneer Butter Masala",price:150},
        {name:"Dal Makhani",price:120},
        {name:"Naan",price:30},
        {name:"Veg Biryani",price:130},
        {name:"Fried Rice",price:120}
    ],
    Snacks: [
        {name:"Burger",price:80},
        {name:"Pizza Slice",price:100},
        {name:"French Fries",price:70},
        {name:"Momos",price:90},
        {name:"Pasta",price:110},
        {name:"Spring Roll",price:85}
    ],
    Drinks: [
        {name:"Coke",price:40},
        {name:"Pepsi",price:40},
        {name:"Coffee",price:50},
        {name:"Tea",price:20},
        {name:"Juice",price:60},
        {name:"Milkshake",price:80}
    ]
};

let totalBill = 0;
let orderDetails = [];

function showMenu() {

    const meal = document.getElementById("mealSelect").value;
    const menuDiv = document.getElementById("menu");

    menuDiv.innerHTML = "";

    menuData[meal].forEach(item => {

        const div = document.createElement("div");
        div.classList.add("menu-item");

        div.innerHTML = `
            <span>${item.name} - ₹${item.price}</span>
            <input type="number" min="0" value="0" id="${item.name}">
        `;

        menuDiv.appendChild(div);
    });

    const addBtn = document.createElement("button");
    addBtn.innerText = "Add To Cart";

    addBtn.onclick = () => {

        menuData[meal].forEach(item => {

            let qty = parseInt(document.getElementById(item.name).value);

            if(qty > 0){

                let itemTotal = qty * item.price;

                totalBill += itemTotal;

                orderDetails.push(
                    `${item.name} x ${qty} = ₹${itemTotal}`
                );
            }
        });

        document.getElementById("bill").innerText = totalBill;

        alert("Items Added To Cart!");
    };

    menuDiv.appendChild(addBtn);
}

function confirmOrder(){

    if(totalBill === 0){
        alert("Please Select Items First");
        return;
    }

    let paymentMode = prompt("Enter Payment Mode (Cash/Online)");

    if(
        paymentMode.toLowerCase() !== "cash" &&
        paymentMode.toLowerCase() !== "online"
    ){
        alert("Invalid Payment Mode");
        return;
    }

    let paid = 0;

    while(paid < totalBill){

        let amount = parseFloat(
            prompt(
                `Total Bill: ₹${totalBill}\nPaid Till Now: ₹${paid}\nRemaining: ₹${totalBill-paid}\nEnter Amount`
            )
        );

        if(isNaN(amount) || amount <= 0){
            alert("Enter Valid Amount");
            continue;
        }

        paid += amount;
    }

    let cashback = paid - totalBill;

    document.getElementById("summary").innerHTML = `
        <h2>Order Confirmed ✅</h2>
        <p><strong>Day:</strong> ${document.getElementById("daySelect").value}</p>
        <p><strong>Meal:</strong> ${document.getElementById("mealSelect").value}</p>
        <p>${orderDetails.join("<br>")}</p>
        <p><strong>Total Bill:</strong> ₹${totalBill}</p>
        <p><strong>Payment Mode:</strong> ${paymentMode}</p>
        <p><strong>Amount Paid:</strong> ₹${paid}</p>
        <p><strong>Cash Back:</strong> ₹${cashback}</p>
        <h3>Thank You For Ordering!</h3>
    `;
}