//your JS code here. If required.
const title = document.getElementById("title");
const author = document.getElementById("author");
const isbn = document.getElementById("isbn");
const submit = document.getElementById("submit");
const bookList = document.getElementById("book-list");

submit.addEventListener("click", function () {

    const titleValue = title.value.trim();
    const authorValue = author.value.trim();
    const isbnValue = isbn.value.trim();

    if (titleValue === "" || authorValue === "" || isbnValue === "") {
        return;
    }

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${titleValue}</td>
        <td>${authorValue}</td>
        <td>${isbnValue}</td>
        <td>
            <button class="delete">Clear</button>
        </td>
    `;

    bookList.appendChild(row);

    title.value = "";
    author.value = "";
    isbn.value = "";
});

bookList.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete")) {
        event.target.parentElement.parentElement.remove();
    }

});