"use client";

import { startTransition, useActionState } from "react";

import { sendTourEnquiry, type EnquiryState } from "@/app/actions/tour-enquiry";
import styles from "./tour-details.module.css";

type Props = {
  tourCode?: string;
  tourTitle: string;
};

const initialState: EnquiryState = { status: "idle", message: "" };

export default function EnquiryForm({ tourCode = "", tourTitle }: Props) {
  const [state, formAction, pending] = useActionState(
    sendTourEnquiry,
    initialState,
  );

  if (state.status === "success") {
    return (
      <p role="status" className={styles.enquirySuccess}>
        {state.message}
      </p>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        // Submitting by hand keeps what was typed if the email fails;
        // React clears the form after a plain form action.
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
    >
      <input type="hidden" name="tourTitle" value={tourTitle} />

      {tourCode && (
        <div className={styles.dateField}>
          <label htmlFor="tour-code">Tour Code</label>

          <input id="tour-code" name="tourCode" value={tourCode} readOnly />
        </div>
      )}

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        aria-label="Full Name"
        autoComplete="name"
        maxLength={150}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        aria-label="Email Address"
        autoComplete="email"
        maxLength={150}
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Mobile Number"
        aria-label="Mobile Number"
        autoComplete="tel"
        maxLength={30}
        required
      />

      <div className={styles.dateField}>
        <label htmlFor="start-date">Tour Date</label>

        <input id="start-date" name="date" type="date" />
      </div>

      <input
        type="number"
        name="travelers"
        placeholder="Number of Travelers"
        aria-label="Number of Travelers"
        min="1"
      />

      <input
        type="number"
        name="nights"
        placeholder="Number of Nights"
        aria-label="Number of Nights"
        min="1"
      />

      <select name="hotel" defaultValue="" aria-label="Select Hotel">
        <option value="" disabled>
          Select Hotel
        </option>

        <option value="5-star">5 Star</option>

        <option value="4-star">4 Star</option>

        <option value="3-star">3 Star</option>
      </select>

      <textarea
        name="requirements"
        placeholder="Additional Requirements"
        aria-label="Additional Requirements"
        rows={4}
        maxLength={3000}
      />

      {/* Spam trap: hidden from people, filled in by bots. */}
      <div hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p role="alert" className={styles.enquiryError}>
          {state.message}
        </p>
      )}

      <button
        type="submit"
        className={styles.enquiryButton}
        disabled={pending}
      >
        {pending ? "SENDING..." : "SEND ENQUIRY"}
      </button>
    </form>
  );
}
