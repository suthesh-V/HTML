async function fecthData() {
    console.log("Fetching Data");
    await new Promise(resolve =>setTimeout(resolve, 2000)); 
}
fecthData();
