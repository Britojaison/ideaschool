"use client";

import { useState, useEffect } from "react";
import { buildLeadMessage, submitLead } from "@/lib/leads";

export default function ContactForm({ successRedirect }: { successRedirect?: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    if (showThankYou) {
      const timer = setTimeout(() => {
        setShowThankYou(false);
        setStatus("idle");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showThankYou]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(form);
    const getValue = (key: string) => {
      const value = formData.get(key);
      return typeof value === "string" ? value.trim() : "";
    };

    const firstName = getValue("firstName");
    const lastName = getValue("lastName");
    const fullName = `${firstName} ${lastName}`.trim();

    try {
      await submitLead({
        full_name: fullName,
        email: getValue("email"),
        phone: getValue("phone") || undefined,
        message: buildLeadMessage([
          ["Message", getValue("message")],
          ["Class Preference", getValue("classPreference")],
          ["Location", getValue("location")],
          ["Age", getValue("age")],
          ["Gender", getValue("gender")],
        ]),
      });

      setStatus("success");
      form.reset();
      if (successRedirect) {
        window.location.assign(successRedirect);
        return;
      }
      setShowThankYou(true);
    } catch (error: unknown) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="applyFormWrapper" style={{ position: "relative", minHeight: "450px", display: "flex", flexDirection: "column", marginTop: "5rem" }}>
      {showThankYou ? (
        <div style={{ 
          margin: "4rem auto auto auto",
          padding: "4rem 2rem", 
          textAlign: "center", 
          animation: "slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          width: "100%",
        }}>
          <style>{`
            @keyframes slideUpFade {
              from { opacity: 0; transform: translateY(40px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          <h3 style={{ color: "#ffffff", fontSize: "3.5rem", fontWeight: "800", marginBottom: "1rem", letterSpacing: "1px" }}>
            Thank you!
          </h3>
          <p style={{ color: "#dafd55", fontSize: "1.2rem", fontWeight: "600" }}>
            You will be contacted shortly.
          </p>
        </div>
      ) : (
        <form className="applyForm" id="apply" onSubmit={handleSubmit}>
          <div className="formRow">
            <label>
              <span>First Name</span>
              <input type="text" name="firstName" autoComplete="given-name" required />
            </label>
            <label>
              <span>Last Name</span>
              <input type="text" name="lastName" autoComplete="family-name" required />
            </label>
          </div>
          <div className="formRow">
            <label>
              <span>Age (optional)</span>
              <input type="number" name="age" min="1" max="120" placeholder="e.g. 22" />
            </label>
            <label>
              <span>Gender (optional)</span>
              <select 
                name="gender" 
                defaultValue=""
                onChange={e => {
                  e.currentTarget.style.color = e.currentTarget.value ? '#ffffff' : 'rgba(255, 255, 255, 0.4)';
                }}
                style={{ color: 'rgba(255, 255, 255, 0.4)' }}
              >
                <option value="" disabled hidden>Select Gender (Optional)</option>
                <option value="Male" style={{ color: '#fff' }}>Male</option>
                <option value="Female" style={{ color: '#fff' }}>Female</option>
                <option value="Other" style={{ color: '#fff' }}>Other</option>
                <option value="Prefer Not to say" style={{ color: '#fff' }}>Prefer Not to say</option>
              </select>
            </label>
          </div>
          <label>
            <span>Location (City / State) (optional)</span>
            <input type="text" name="location" placeholder="e.g. Bangalore, Karnataka" />
          </label>
          <label>
            <span>Class Preference (Online / Offline)</span>
            <select 
              name="classPreference" 
              defaultValue=""
              onChange={e => {
                e.currentTarget.style.color = e.currentTarget.value ? '#ffffff' : 'rgba(255, 255, 255, 0.4)';
              }}
              style={{ color: 'rgba(255, 255, 255, 0.4)' }}
            >
              <option value="" disabled hidden>Select Online or Offline</option>
              <option value="Offline Class (Bangalore Studio)" style={{ color: '#ffffff', backgroundColor: '#141418' }}>Offline Class (Bangalore Studio)</option>
              <option value="Online Class (Live Interactive)" style={{ color: '#ffffff', backgroundColor: '#141418' }}>Online Class (Live Interactive)</option>
            </select>
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            <span>Phone</span>
            <input type="tel" name="phone" autoComplete="tel" required />
          </label>
          <label>
            <span>Message (optional)</span>
            <textarea name="message" rows={4} />
          </label>
          <button type="submit" disabled={status === "submitting"} style={{ opacity: status === "submitting" ? 0.7 : 1 }}>
            {status === "submitting" ? "Submitting..." : "Apply now"}
          </button>
          
          {status === "error" && (
            <p role="alert" style={{ color: "#ff4444", marginTop: "1rem", fontWeight: "bold" }}>
              {errorMessage || "Something went wrong. Please try again."}
            </p>
          )}
          
          <p style={{ marginTop: status === "idle" || status === "submitting" ? "1rem" : "0.5rem" }}>
            Limited seats available for the upcoming batch.
          </p>
        </form>
      )}
    </div>
  );
}
