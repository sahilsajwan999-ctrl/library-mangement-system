function addBook(){

    let bookName =
    document.getElementById("bookName").value;

    let authorName =
    document.getElementById("authorName").value;

    if(bookName == "" || authorName == ""){
        alert("Fill all fields");
        return;
    }

    let table =
    document.getElementById("bookList");

    let row =
    `
    <tr>
        <td>${bookName}</td>
        <td>${authorName}</td>
        <td>Available</td>
    </tr>
    `;

    table.innerHTML += row;

    document.getElementById("bookName").value = "";
    document.getElementById("authorName").value = "";
}