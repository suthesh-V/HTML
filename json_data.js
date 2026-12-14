let apiResponse = `[
    {"Product" : "Laptop", "Price" : 50000},
    {"Product" : "Mobile", "Price" : 30000},
    {"product" : "Tablet", "price" : 20000}
]`;
 let obj = JSON.parse(apiResponse);
 console.log(obj[1].Product);  
