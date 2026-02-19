let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

function saveContacts() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

function displayContacts() {
    const list = document.getElementById('contactList');
    list.innerHTML = "";

    contacts.forEach((contact, index) => {
        list.innerHTML += `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.phone}</td>
                <td>${contact.email}</td>
                <td>
                    <button onclick="editContact(${index})">Edit</button>
                    <button onclick="deleteContact(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function addContact() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;

    if (!name || !phone || !email) {
        alert("Please fill all fields");
        return;
    }

    contacts.push({ name, phone, email });
    saveContacts();
    displayContacts();

    document.getElementById('name').value = "";
    document.getElementById('phone').value = "";
    document.getElementById('email').value = "";
}

function deleteContact(index) {
    contacts.splice(index, 1);
    saveContacts();
    displayContacts();
}

function editContact(index) {
    const contact = contacts[index];
    document.getElementById('name').value = contact.name;
    document.getElementById('phone').value = contact.phone;
    document.getElementById('email').value = contact.email;

    deleteContact(index);
}

displayContacts();
