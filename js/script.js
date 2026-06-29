function scrollToJobs() {

    document.querySelector('.featured-jobs')
    .scrollIntoView({ behavior: 'smooth' });
}

function searchJobs() {

    let input = document.querySelector('.search-input').value.toLowerCase();
    let jobs = document.querySelectorAll('.job-card');

    jobs.forEach(job => {
        let title = job.querySelector('h3').innerText.toLowerCase();

        if(input === "") {
            job.style.display = "block";
        }
        if(title.includes(input)) {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }
    });
}

function showAllJobs() {

    let jobs = document.querySelectorAll('.job-card');

    jobs.forEach(job => {
        job.style.display = "block";
    });
}

let params = new URLSearchParams(window.location.search);
let job = params.get("job");

const jobsData = {
    frontend: {
        title: "Frontend Developer",
        company: "Company: ABC",
        location: "Location: Ramallah",
        salary: "Salary: $1500"
    },

    backend: {
        title: "Backend Developer",
        company: "Company: XYZ",
        location: "Location: Nablus",
        salary: "Salary: $1700"
    },

    designer: {
        title: "UI/UX Designer",
        company: "Company: DesignPro",
        location: "Location: Jerusalem",
        salary: "Salary: $1400"
    }
};

let selectedJob = jobsData[job];

if (selectedJob) {
    document.querySelector("#job-title").innerText = selectedJob.title;
    document.querySelector("#company").innerText = selectedJob.company;
    document.querySelector("#location").innerText = selectedJob.location;
    document.querySelector("#salary").innerText = selectedJob.salary;
}

function applyJob() {

    let name = document.querySelector("#name").value;
    let email = document.querySelector("#email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields !");
        return;
    }

    let jobApplication = {
        name: name,
        email: email
    };

    let oldData = JSON.parse(localStorage.getItem("application")) || [];

    oldData.push(jobApplication);
    localStorage.setItem("application", JSON.stringify(oldData));
    console.log("Saved successfully");
    document.querySelector("#name").value = "";
    document.querySelector("#email").value = "";
}

function showApplications() {
    let data = JSON.parse(localStorage.getItem("application")) ||[];
    let body = document.querySelector("#applications-body");
    body.innerHTML = "";
    data.forEach(app => {
        body.innerHTML +=`
        <tr>
            <td>${app.name}</td>
            <td>${app.email}</td>
        </tr>
        `;
    });
}

showApplications();

