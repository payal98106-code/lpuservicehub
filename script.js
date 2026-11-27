const services = [
  {
    id: "electrical", name: "Electrical Repairs", blurb: "Switches, wiring, fans",
    inspection: 199,
    repairs: [
      ["Switch or socket replacement", "₹150 to ₹300"],
      ["Fan installation", "₹300 to ₹500"],
      ["MCB or fuse replacement", "₹250 to ₹600"],
      ["Wiring fault repair", "₹500 to ₹1,500"]
    ],
    techs: [
      { name: "PRAKHAR SHUKLA", years: 9 },
      { name: "HARI OM", years: 6 }
    ]
  },
  {
    id: "plumbing", name: "Plumbing Leaks", blurb: "Taps, pipes, drains",
    inspection: 199,
    repairs: [
      ["Tap or shower repair", "₹150 to ₹400"],
      ["Flush tank repair", "₹300 to ₹700"],
      ["Drain unblocking", "₹400 to ₹1,000"],
      ["Pipe leak fix", "₹400 to ₹1,200"]
    ],
    techs: [
      { name: "ARYAN SINGH", years: 11 },
      { name: "PAYAL", years: 5 }
    ]
  },
  {
    id: "carpentry", name: "Carpentry", blurb: "Doors, furniture, frames",
    inspection: 249,
    repairs: [
      ["Door or hinge repair", "₹200 to ₹500"],
      ["Drawer or cabinet repair", "₹300 to ₹800"],
      ["Furniture assembly", "₹400 to ₹1,000"],
      ["Window frame repair", "₹500 to ₹1,500"]
    ],
    techs: [
      { name: "MISHRA JI", years: 14 },
      { name: "DEEPIKA", years: 7 }
    ]
  },
  {
    id: "locksmith", name: "Locksmith Services", blurb: "Locks, keys, lockouts",
    inspection: 149,
    repairs: [
      ["Duplicate key", "₹50 to ₹150"],
      ["Broken lock repair", "₹250 to ₹600"],
      ["Lock replacement", "₹300 to ₹800"],
      ["Emergency door opening", "₹500 to ₹1,200"]
    ],
    techs: [
      { name: "ANSHIKA ", years: 8 },
      { name: "RISHBH", years: 4 }
    ]
  }
];
const grid          = document.getElementById("service-grid");
const rateSection   = document.getElementById("rate-section");
const serviceSelect = document.getElementById("service-select");
const form          = document.getElementById("booking-form");
const formError     = document.getElementById("form-error");
const confirmBox    = document.getElementById("confirm");
let bookingCount = 0;
serviceSelect.innerHTML = '<option value="">Choose a service</option>';

services.forEach(function (service) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "service";
  card.id = "card-" + service.id;
  card.innerHTML = "<strong>" + service.name + "</strong><span>" + service.blurb + "</span>";
  card.addEventListener("click", function () {
    chooseService(service.id);
  });
  grid.appendChild(card);
  const option = document.createElement("option");
  option.value = service.id;
  option.textContent = service.name;
  serviceSelect.appendChild(option);
});
function chooseService(id) {
  const service = services.find(function (s) { return s.id === id; });
  document.querySelectorAll(".service").forEach(function (c) {
    c.classList.remove("active");
  });
  document.getElementById("card-" + id).classList.add("active");
  document.getElementById("rate-title").textContent = service.name + ": rate card";
  document.getElementById("rate-inspection").textContent =
    "Inspection charge: ₹" + service.inspection + " per visit";

  const rows = document.getElementById("rate-rows");
  rows.innerHTML = "";
  service.repairs.forEach(function (repair) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td>" + repair[0] + "</td><td>" + repair[1] + "</td>";
    rows.appendChild(tr);
  });
  rateSection.hidden = false;
  serviceSelect.value = id;
}
serviceSelect.addEventListener("change", function () {
  if (serviceSelect.value !== "") chooseService(serviceSelect.value);
});
form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const serviceId = serviceSelect.value;
  const name      = document.getElementById("name").value.trim();
  const address   = document.getElementById("address").value.trim();
  const slot      = document.getElementById("slot").value;
  const problem   = document.getElementById("problem").value.trim();
  if (serviceId === "") { formError.textContent = "Choose a service."; return; }
  if (name === "")      { formError.textContent = "Enter your name."; return; }
  if (address === "")   { formError.textContent = "Enter the address for the visit."; return; }
  if (slot === "")      { formError.textContent = "Choose a time slot."; return; }
  if (problem === "")   { formError.textContent = "Describe the problem in a sentence or two."; return; }
  formError.textContent = "";
  const service = services.find(function (s) { return s.id === serviceId; });
  const tech = service.techs[bookingCount % service.techs.length];
  bookingCount += 1;
  const initials = tech.name.split(" ").map(function (word) { return word[0]; }).join("");

  document.getElementById("photo").textContent = initials;
  document.getElementById("tech-name").textContent = tech.name;
  document.getElementById("tech-role").textContent =
    service.name + " specialist, " + tech.years + " years of experience";
  document.getElementById("tech-visit").textContent =
    "Arriving at " + address + ", " + slot + ". Inspection charge: ₹" + service.inspection + ".";
  document.getElementById("tech-ref").textContent =
    "Booking for " + name + ", reference FIN-" + (1000 + bookingCount);

  confirmBox.hidden = false;
  confirmBox.scrollIntoView({ behavior: "smooth" });
  form.reset();
});
