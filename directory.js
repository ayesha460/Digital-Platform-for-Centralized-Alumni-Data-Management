// Sample Alumni Data
const alumniData = [
    { name: "Rahul Sharma", batch: "2020", course: "CSE", company: "TCS" },
    { name: "Priya Singh", batch: "2021", course: "ECE", company: "Infosys" },
    { name: "Amit Verma", batch: "2020", course: "CSE", company: "Wipro" },
    { name: "Sneha Kapoor", batch: "2022", course: "BBA", company: "HDFC Bank" },
    { name: "Karan Mehta", batch: "2021", course: "CSE", company: "Google" }
];

const container = document.getElementById("alumniContainer");

// Function to display alumni cards
function displayAlumni(data) {
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>No alumni found.</p>";
        return;
    }

    data.forEach(alum => {
        const card = `
            <div class="card">
                <h3>${alum.name}</h3>
                <p><strong>Batch:</strong> ${alum.batch}</p>
                <p><strong>Course:</strong> ${alum.course}</p>
                <p><strong>Company:</strong> ${alum.company}</p>
            </div>
        `;
        container.innerHTML += card;
    });
}

// Filter Function
function filterAlumni() {

    const nameInput = document.getElementById("searchName").value.toLowerCase();
    const batchInput = document.getElementById("filterBatch").value;
    const courseInput = document.getElementById("filterCourse").value;

    const filteredData = alumniData.filter(alum => {

        const matchName = alum.name.toLowerCase().includes(nameInput);
        const matchBatch = batchInput === "" || alum.batch === batchInput;
        const matchCourse = courseInput === "" || alum.course === courseInput;

        return matchName && matchBatch && matchCourse;
    });

    displayAlumni(filteredData);
}

// Show all alumni when page loads
displayAlumni(alumniData);
