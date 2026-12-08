"use client";

import { FormEvent, useEffect, useState } from "react";

function todayLocal() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function QuoteForm() {
  const [formError, setFormError] = useState("");
  const [selectedPickup, setSelectedPickup] = useState("");
  const [selectedDestination, setSelectedDestination] = useState("");
  const minDate = todayLocal();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSelectedPickup(params.get("pickup") || "");
    setSelectedDestination(params.get("destination") || "");
  }, []);

  function sendQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const pickup = String(data.get("from") || "").trim();
    const destination = String(data.get("to") || "").trim();
    const movingDate = String(data.get("movingDate") || "");

    if (pickup.toLocaleLowerCase() === destination.toLocaleLowerCase()) {
      setFormError("Pickup and destination cannot be the same. Please enter the correct moving locations.");
      return;
    }
    if (movingDate < minDate) {
      setFormError("Please select today or a future moving date.");
      return;
    }

    setFormError("");
    const formattedDate = new Intl.DateTimeFormat("en-IN", { day:"numeric", month:"long", year:"numeric" }).format(new Date(`${movingDate}T12:00:00`));
    const message = `Hello VVV Packers and Movers,\n\nI need a moving quote.\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nMove date: ${formattedDate}\nMove: ${pickup} to ${destination}\nService: ${data.get("service")}\nDetails: ${data.get("details") || "Not specified"}`;
    window.open(`https://wa.me/919092438897?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return <form className="quote-form" onSubmit={sendQuote} noValidate>
    <div className="eyebrow">Request a callback</div>
    <h2>Get your moving quote</h2>
    <p className="required-note"><span aria-hidden="true">*</span> Required fields</p>
    <div className="form-grid">
      <div><label htmlFor="name">Your name <span aria-hidden="true">*</span></label><input id="name" name="name" type="text" autoComplete="name" minLength={2} maxLength={70} pattern="[A-Za-z][A-Za-z .'-]{1,}" title="Enter at least 2 letters for your name." required/></div>
      <div><label htmlFor="phone">Mobile number <span aria-hidden="true">*</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile number" title="Enter a valid 10-digit Indian mobile number." required/></div>
      <div><label htmlFor="from">Moving from <span aria-hidden="true">*</span></label><input id="from" name="from" type="text" autoComplete="address-level2" minLength={2} maxLength={100} placeholder="Area / city" value={selectedPickup} onChange={event => setSelectedPickup(event.target.value)} required/></div>
      <div><label htmlFor="to">Moving to <span aria-hidden="true">*</span></label><input id="to" name="to" type="text" autoComplete="address-level2" minLength={2} maxLength={100} placeholder="Area / city" value={selectedDestination} onChange={event => setSelectedDestination(event.target.value)} required/></div>
      <div className="full"><label htmlFor="movingDate">Preferred moving date <span aria-hidden="true">*</span></label><input id="movingDate" name="movingDate" type="date" min={minDate} required/></div>
      <div className="full"><label htmlFor="service">Service required <span aria-hidden="true">*</span></label><select id="service" name="service" defaultValue="" required><option value="" disabled>Select a moving service</option><option>House Shifting</option><option>Apartment Shifting</option><option>Office Relocation</option><option>Local Moving</option><option>Intercity / Interstate Moving</option><option>Commercial / Warehouse Moving</option></select></div>
      <div className="full"><label htmlFor="details">Move details <small>(optional)</small></label><textarea id="details" name="details" maxLength={500} placeholder="Home size, floor / lift access, items to move or any special requirements"/></div>
      <div className="full">{formError && <p className="form-error" role="alert">{formError}</p>}<button className="btn" type="submit">Send Request on WhatsApp</button><p className="form-note">WhatsApp opens with your validated request pre-filled for VVV Packers and Movers.</p></div>
    </div>
  </form>;
}
