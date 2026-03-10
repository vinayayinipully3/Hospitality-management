let reservationCounter = 46;

document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const date = document.getElementById('arrivalDate').value;
    const type = document.getElementById('roomType').value;
    const name = document.getElementById('guestName').value;
    const resNo = reservationCounter++;

    if (!date || !name) {
        alert("Please fill in Arrival Date and Guest Name");
        return;
    }

    const tbody = document.getElementById('reservationsBody');
    const newRow = `
        <tr id="res-${resNo}">
            <td>${resNo}</td>
            <td>${date}</td>
            <td>${name}</td>
            <td>${type}</td>
            <td><span class="status-badge status-confirmed">Confirmed</span></td>
            <td class="action-btns">
                <button class="btn btn-sm btn-outline-light"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteRow('res-${resNo}')"><i class="bi bi-trash"></i></button>
            </td>
        </tr>
    `;

    tbody.insertAdjacentHTML('beforeend', newRow);
    this.reset();
    showList();
});

function deleteRow(rowId) {
    if (confirm("Are you sure you want to delete this reservation?")) {
        const element = document.getElementById(rowId);
        if (element) {
            element.remove();
        }
    }
}


function showForm() {
    document.getElementById('listView').classList.remove('active');
    document.getElementById('formView').classList.add('active');
    document.getElementById('listActions').style.display = 'none';
    document.getElementById('formActions').style.display = 'block';
}

function showList() {
    document.getElementById('formView').classList.remove('active');
    document.getElementById('listView').classList.add('active');
    document.getElementById('formActions').style.display = 'none';
    document.getElementById('listActions').style.display = 'block';
}
