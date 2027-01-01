(() => {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const trekSelect = form.querySelector("#trek");
  const bookingType = form.querySelector("#bookingType");
  const arrival = form.querySelector("#date");
  const people = form.querySelector("#people");
  const phone = form.querySelector("#phone");
  const status = form.querySelector("#bookingStatus");

  if (bookingType) {
    bookingType.disabled = true;
  }

  if (arrival) {
    arrival.id = "arrivalDate";
    arrival.name = "arrivalDate";
    const label = form.querySelector('label[for="date"]');
    if (label) { label.htmlFor = "arrivalDate"; label.lastChild.textContent = " Arrival date *"; }
  }

  const grid = form.querySelector(".booking-form-grid");
  const insertionPoint = grid?.querySelector(".booking-field.booking-field-wide");
  const extraMarkup = document.createElement("div");
  extraMarkup.className = "booking-extra-section";
  extraMarkup.innerHTML = `
    <div class="booking-mode-grid" role="radiogroup" aria-label="Booking type">
      <label class="booking-mode-option"><input type="radio" name="bookingMode" value="Individual Booking" checked><span><strong>Individual Booking</strong><small>Select one service</small></span></label>
      <label class="booking-mode-option"><input type="radio" name="bookingMode" value="Customised Booking"><span><strong>Customised Booking</strong><small>Build a combination</small></span></label>
    </div>
    <div id="individualSection">
      <div class="booking-field"><label for="selectedService">Selected Service *</label><select id="selectedService" name="selectedService" required>
        <option value="">Select a service</option><option>Trekking</option><option>Bird Watching</option><option>Nature Walk</option><option>Village Tour</option><option>Stargazing</option><option>Camping</option><option>Educational Collaboration with Institutes</option>
      </select></div>
    </div>
    <div id="customSection" hidden>
      <div class="booking-field"><label for="selectedPackage">Combination Package</label><select id="selectedPackage" name="selectedPackage">
        <option value="">Build your own combination</option><option value="nature-explorer">Nature Explorer</option><option value="himalayan-adventure">Himalayan Adventure</option><option value="stars-mountains">Stars &amp; Mountains</option><option value="village-discovery">Village Discovery</option><option value="himalayan-wildlife">Himalayan Wildlife</option><option value="complete-himalayan">Complete Himalayan Experience</option><option value="educational-tour">Educational Tour</option><option value="educational-activities">Educational Activities</option><option value="trek-camp-stars">Trekking + Camping + Stargazing</option>
      </select></div>
      <div class="custom-activities-grid">
        ${["Trekking","Bird Watching","Nature Walk","Village Tour","Stargazing","Camping","Educational Collaboration with Institutes"].map(v => `<label class="custom-activity"><input type="checkbox" name="activities" value="${v}"><span>${v}</span></label>`).join("")}
      </div>
    </div>
  `;
  if (grid && insertionPoint) grid.insertBefore(extraMarkup, insertionPoint);

  const departureMarkup = document.createElement("div");
  departureMarkup.className = "booking-field";
  departureMarkup.innerHTML = '<label for="departureDate">Departure date *</label><input type="date" id="departureDate" name="departureDate" required />';
  if (grid && insertionPoint) grid.insertBefore(departureMarkup, insertionPoint);

  const travelMarkup = document.createElement("div");
  travelMarkup.className = "booking-field booking-field-wide";
  travelMarkup.innerHTML = `
    <div class="booking-form-grid">
      <div class="booking-field"><label for="pickupLocation">Pickup Location</label><input id="pickupLocation" name="pickupLocation"></div>
      <div class="booking-field"><label for="dropLocation">Drop Location</label><input id="dropLocation" name="dropLocation"></div>
      <div class="booking-field"><label for="totalCost">Total Package Cost</label><input id="totalCost" name="totalCost" value="Quote pending" readonly></div>
      <div class="booking-field"><label for="paymentStatus">Payment Status</label><input id="paymentStatus" name="paymentStatus" value="No payment collected" readonly></div>
    </div>`;
  if (grid && insertionPoint) grid.insertBefore(travelMarkup, insertionPoint);

  const educationalMarkup = document.createElement("div");
  educationalMarkup.id = "educationalSection";
  educationalMarkup.className = "booking-extra-section educational-fields-grid";
  educationalMarkup.hidden = true;
  educationalMarkup.innerHTML = `
    <div class="booking-field"><label for="instituteName">School, College or Institute Name *</label><input id="instituteName" name="instituteName"></div>
    <div class="booking-field"><label for="coordinatorName">Adult Coordinator's Full Name *</label><input id="coordinatorName" name="coordinatorName"></div>
    <div class="booking-field"><label for="coordinatorPhone">Coordinator Contact Number *</label><input id="coordinatorPhone" name="coordinatorPhone"></div>
    <div class="booking-field"><label for="coordinatorEmail">Coordinator Email *</label><input type="email" id="coordinatorEmail" name="coordinatorEmail"></div>
    <div class="booking-field"><label for="classGroup">Class or Age Group</label><input id="classGroup" name="classGroup"></div>
    <div class="booking-field"><label for="students">Number of Students *</label><input type="number" id="students" name="students" min="1" value="1"></div>
    <div class="booking-field"><label for="teachers">Number of Accompanying Teachers or Adults *</label><input type="number" id="teachers" name="teachers" min="0" value="0"></div>
    <div class="booking-field"><label for="educationalProgramme">Educational Programme</label><input id="educationalProgramme" name="educationalProgramme"></div>
    <div class="booking-field"><label for="workshops">Preferred Workshops</label><input id="workshops" name="workshops"></div>
    <div class="booking-field"><label for="learningObjectives">Learning Objectives</label><textarea id="learningObjectives" name="learningObjectives" rows="3"></textarea></div>
  `;
  if (grid) grid.appendChild(educationalMarkup);

  const alcoholNotice = document.createElement("p");
  alcoholNotice.className = "alcohol-notice";
  alcoholNotice.textContent = "Alcohol is strictly prohibited during all Unbound Himalayas trips and activities.";
  form.insertBefore(alcoholNotice, form.querySelector(".booking-consent"));

  const selectedService = form.querySelector("#selectedService");
  const packageSelect = form.querySelector("#selectedPackage");
  const departure = form.querySelector("#departureDate");
  const modeRadios = Array.from(form.querySelectorAll('input[name="bookingMode"]'));
  const individualSection = form.querySelector("#individualSection");
  const customSection = form.querySelector("#customSection");
  const educationalSection = form.querySelector("#educationalSection");

  const food = form.querySelector("#food");
  if (food) food.innerHTML = '<option>Not Required</option><option>Standard Meal</option><option>Breakfast and Dinner</option><option>Vegetarian</option><option>Vegan</option><option>Jain Food</option><option>Other Special Requirements</option><option>Need Advice</option>';
  const accommodation = form.querySelector("#accommodation");
  if (accommodation) accommodation.innerHTML = '<option>Not Required</option><option>Camping</option><option>Homestay</option><option>Hotel Stay</option><option>Two Nights Hotel Stay</option><option>Not Sure</option>';
  const transportation = form.querySelector("#transportation");
  if (transportation) transportation.innerHTML = '<option>Private Vehicle</option><option>Own Transport</option><option>Not Required</option><option>Need Advice</option>';

  const packageActivities = {
    "nature-explorer": ["Bird Watching","Nature Walk"],
    "himalayan-adventure": ["Trekking","Camping"],
    "stars-mountains": ["Stargazing","Camping"],
    "village-discovery": ["Village Tour","Nature Walk"],
    "himalayan-wildlife": ["Trekking","Bird Watching"],
    "complete-himalayan": ["Trekking","Bird Watching","Nature Walk","Village Tour","Stargazing","Camping"],
    "educational-tour": ["Nature Walk","Bird Watching","Village Tour"],
    "educational-activities": ["Bird Watching","Educational Collaboration with Institutes"],
    "trek-camp-stars": ["Trekking","Camping","Stargazing"]
  };
  const packageNames = {
    "nature-explorer":"Nature Explorer","himalayan-adventure":"Himalayan Adventure","stars-mountains":"Stars & Mountains","village-discovery":"Village Discovery","himalayan-wildlife":"Himalayan Wildlife","complete-himalayan":"Complete Himalayan Experience","educational-tour":"Educational Tour","educational-activities":"Educational Activities","trek-camp-stars":"Trekking + Camping + Stargazing"
  };

  function localToday() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10);
  }
  if (arrival) arrival.min = localToday();
  if (departure) departure.min = localToday();

  function setMode() {
    const mode = form.querySelector('input[name="bookingMode"]:checked')?.value;
    const custom = mode === "Customised Booking";
    individualSection.hidden = custom;
    customSection.hidden = !custom;
    selectedService.required = !custom;
    updateEducational();
    updateSummary();
  }
  modeRadios.forEach(radio => radio.addEventListener("change", setMode));

  function updateEducational() {
    const mode = form.querySelector('input[name="bookingMode"]:checked')?.value;
    const activities = Array.from(form.querySelectorAll('input[name="activities"]:checked')).map(i => i.value);
    const show = (mode === "Individual Booking" && selectedService?.value === "Educational Collaboration with Institutes") ||
      (mode === "Customised Booking" && activities.includes("Educational Collaboration with Institutes")) ||
      ["educational-tour","educational-activities"].includes(packageSelect?.value);
    educationalSection.hidden = !show;
    educationalSection.querySelectorAll("input,textarea").forEach(field => {
      field.disabled = !show;
      if (["instituteName","coordinatorName","coordinatorPhone","coordinatorEmail","students","teachers"].includes(field.id)) field.required = show;
    });
    updateTrekkingDestination();
  }

  function updateTrekkingDestination() {
    if (!trekSelect) return;
    const mode = form.querySelector('input[name="bookingMode"]:checked')?.value;
    const customActivities = Array.from(form.querySelectorAll('input[name="activities"]:checked')).map(input => input.value);
    const trekkingNeeded = mode === "Individual Booking"
      ? selectedService?.value === "Trekking"
      : customActivities.includes("Trekking");
    trekSelect.disabled = !trekkingNeeded;
    trekSelect.required = trekkingNeeded;
  }

  function updateSummary() {
    const mode = form.querySelector('input[name="bookingMode"]:checked')?.value || "Individual Booking";
    const activities = mode === "Customised Booking"
      ? Array.from(form.querySelectorAll('input[name="activities"]:checked')).map(i => i.value)
      : (selectedService?.value ? [selectedService.value] : []);
    const summary = document.querySelector(".booking-summary");
    if (!summary) return;
    let dl = summary.querySelector("dl");
    if (!dl) return;
    dl.innerHTML = `
      <div><dt>Booking Type</dt><dd>${mode}</dd></div>
      <div><dt>Selected Package</dt><dd>${packageNames[packageSelect?.value] || "Not selected"}</dd></div>
      <div><dt>Selected Activities</dt><dd>${activities.join(", ") || "Not selected"}</dd></div>
      <div><dt>Trekking Destination</dt><dd>${trekSelect?.value || "Not selected"}</dd></div>
      <div><dt>Number of Participants</dt><dd>${participantTotal()}</dd></div>
      <div><dt>Arrival Date</dt><dd>${arrival?.value || "Not selected"}</dd></div>
      <div><dt>Departure Date</dt><dd>${departure?.value || "Not selected"}</dd></div>
      <div><dt>Food Requirement</dt><dd>${form.querySelector("#food")?.value || "Not selected"}</dd></div>
      <div><dt>Accommodation Requirement</dt><dd>${form.querySelector("#accommodation")?.value || "Not selected"}</dd></div>
      <div><dt>Transportation Requirement</dt><dd>${form.querySelector("#transportation")?.value || "Not selected"}</dd></div>
      <div><dt>Pickup Location</dt><dd>${form.querySelector("#pickupLocation")?.value || "Not selected"}</dd></div>
      <div><dt>Drop Location</dt><dd>${form.querySelector("#dropLocation")?.value || "Not selected"}</dd></div>
      <div><dt>Total Package Cost</dt><dd>Quote pending</dd></div>
      <div><dt>Payment Status</dt><dd>No payment collected</dd></div>`;
  }
  function participantTotal() {
    if (!educationalSection?.hidden) {
      const students = Number(form.querySelector("#students")?.value || 0);
      const teachers = Number(form.querySelector("#teachers")?.value || 0);
      if (students || teachers) return String(students + teachers);
    }
    return people?.value || "Not selected";
  }

  packageSelect?.addEventListener("change", () => {
    form.querySelectorAll('input[name="activities"]').forEach(i => i.checked = false);
    const activities = packageActivities[packageSelect.value] || [];
    activities.forEach(value => {
      const input = Array.from(form.querySelectorAll('input[name="activities"]')).find(i => i.value === value);
      if (input) input.checked = true;
    });
    updateEducational();
    updateSummary();
  });
  form.querySelectorAll('input[name="activities"]').forEach(input => input.addEventListener("change", () => {
    packageSelect.value = "";
    updateEducational();
    updateSummary();
  }));
  selectedService?.addEventListener("change", () => { updateEducational(); updateSummary(); });
  form.addEventListener("input", updateSummary);
  form.addEventListener("change", updateSummary);

  if (phone) phone.addEventListener("input", () => phone.setCustomValidity(""));
  if (people) people.addEventListener("input", () => people.setCustomValidity(""));
  if (arrival) arrival.addEventListener("change", () => { if (departure) departure.min = arrival.value || localToday(); updateSummary(); });

  const trekParam = params.get("trek");
  const serviceParam = params.get("service");
  const packageParam = params.get("package");
  const modeParam = params.get("mode");
  if (trekParam && trekSelect) {
    const names = {kartik:"Kartik Swami Trek",chopta:"Chopta–Tungnath–Chandrashila Trek",kedarnath:"Kedarnath Trek",madhy:"Madhyamaheshwar Trek",deoriatal:"Deoriatal Trek",badhani:"Badhani Tal Trek",triyu:"Triyuginarayan Trek",chandrabadhni:"Chandrabadni Trek","bird-watching":"Bird Watching Tour"};
    if (names[trekParam]) { trekSelect.value = names[trekParam]; selectedService.value = trekParam === "bird-watching" ? "Bird Watching" : "Trekking"; }
  }
  if (serviceParam) {
    selectedService.value = serviceParam;
  }
  if (modeParam === "custom") {
    const radio = Array.from(modeRadios).find(r => r.value === "Customised Booking");
    if (radio) { radio.checked = true; setMode(); }
  }
  if (packageParam && packageSelect) {
    packageSelect.value = packageParam;
    packageSelect.dispatchEvent(new Event("change"));
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (status) { status.hidden = true; status.classList.remove("is-error"); }
    const phoneDigits = (phone?.value || "").replace(/\D/g, "");
    if (!phone || !phone.value.trim() || phoneDigits.length < 7 || phoneDigits.length > 15) {
      phone?.setCustomValidity("Enter a valid mobile number with 7 to 15 digits.");
      phone?.reportValidity();
      return;
    }
    phone.setCustomValidity("");
    if (people && (!Number.isInteger(Number(people.value)) || Number(people.value) < 1)) {
      people.setCustomValidity("Enter at least one participant.");
      people.reportValidity();
      return;
    }
    people?.setCustomValidity("");
    if (departure && arrival?.value && departure.value < arrival.value) {
      departure.setCustomValidity("Departure date cannot be before arrival date.");
      departure.reportValidity();
      return;
    }
    departure?.setCustomValidity("");
    const mode = form.querySelector('input[name="bookingMode"]:checked')?.value;
    if (mode === "Individual Booking" && !selectedService?.value) {
      selectedService?.setCustomValidity("Select one service.");
      selectedService?.reportValidity();
      return;
    }
    if (mode === "Customised Booking") {
      const count = form.querySelectorAll('input[name="activities"]:checked').length;
      const educationalPackage = ["educational-tour","educational-activities"].includes(packageSelect?.value);
      if (count < 2 && !educationalPackage) {
        if (status) { status.textContent = "A normal custom trip requires at least two activities."; status.classList.add("is-error"); status.hidden = false; }
        return;
      }
    }
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const data = new FormData(form);
    const modeValue = data.get("bookingMode");
    const activities = modeValue === "Customised Booking" ? Array.from(form.querySelectorAll('input[name="activities"]:checked')).map(i => i.value).join(", ") : (data.get("selectedService") || "");
    const message = `UNBOUND HIMALAYAS
NEW BOOKING ENQUIRY

Customer Details
Full Name: ${data.get("name")}
Contact Number: ${data.get("phone")}
Email: ${data.get("email") || "Not provided"}

Booking Details
Booking Type: ${modeValue}
Selected Services: ${activities || "Not selected"}
Selected Package: ${packageNames[data.get("selectedPackage")] || "Not selected"}
Trek Destination: ${trekSelect?.value || "Not selected"}
Total Participants: ${participantTotal()}
Arrival Date: ${data.get("arrivalDate") || "Not selected"}
Departure Date: ${data.get("departureDate") || "Not selected"}

Travel Requirements
Food: ${data.get("food") || "Not selected"}
Accommodation: ${data.get("accommodation") || "Not selected"}
Transportation: ${data.get("transportation") || "Not selected"}
Pickup Location: ${data.get("pickupLocation") || "Not selected"}
Drop Location: ${data.get("dropLocation") || "Not selected"}
Special Requirements: ${data.get("specialRequest") || "None"}

${educationalSection.hidden ? "" : `Educational Details
Institute Name: ${data.get("instituteName")}
Coordinator: ${data.get("coordinatorName")}
Coordinator Contact: ${data.get("coordinatorPhone")}
Coordinator Email: ${data.get("coordinatorEmail") || "Not provided"}
Class or Age Group: ${data.get("classGroup") || "Not provided"}
Students: ${data.get("students") || "0"}
Teachers: ${data.get("teachers") || "0"}
Learning Objectives: ${data.get("learningObjectives") || "Not provided"}
Selected Workshops: ${data.get("workshops") || "Not provided"}

`}Payment Information
Total Package Cost: Quote pending
Payment Status: No payment collected

Additional Information
Alcohol is prohibited during the trip.

Please confirm availability, inclusions,
final quotation and booking arrangements.

Photography preference: ${data.get("promotionalConsent") === "Agreed" ? "Wants to be contacted regarding specific media permission" : "Not selected"}
Joining a trip does not grant permission to publish photographs or videos.`;
    const url = `https://wa.me/919084738318?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, "_blank");
    if (!opened) {
      if (status) { status.textContent = "WhatsApp could not be opened. Allow pop-ups or contact +91 90847 38318."; status.classList.add("is-error"); status.hidden = false; }
      return;
    }
    if (status) { status.textContent = "Your enquiry review has been prepared in WhatsApp. Review it and send it yourself. This is not a confirmed booking."; status.hidden = false; }
  });

  setMode();
})();
