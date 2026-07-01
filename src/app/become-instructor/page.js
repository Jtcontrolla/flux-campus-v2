"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import "../become-instructor/page.css";

export default function Page() {
  // form state tracking
  const [fields, setFields] = useState({
    FullName: "",
    Email: "",
    Portfolio: "",
    Subject: "",
    message: "",
  });

  // errors memory tracking
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  // tracks what the user is typing
  const handleTyping = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));

    // clear individual errors as the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleValidationAndSubmit = (e) => {
    e.preventDefault();
    let currentErrors = {};

    //required field validation
    if (!fields.FullName.trim())
      currentErrors.FullName = "Please enter your full name";
    if (!fields.Portfolio.trim())
      currentErrors.Portfolio = "Please enter your linkedin or portfolio link";
    if (!fields.Subject.trim())
      currentErrors.Subject = "Please enter the track you want to teach";
    if (!fields.message.trim())
      currentErrors.message = "Please enter why you will be a great fit";

    // email validation: must be a valid email and end with @gmail.com
    if (!fields.Email.trim()) {
      currentErrors.Email = "Please enter your email address";
    } else if (!fields.Email.toLowerCase().endsWith("@gmail.com")) {
      currentErrors.Email = "Please enter a valid email ending with @gmail.com";
    }

    // if there are errors, stop here and display them
    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);

      // if everything is perfect, show success screen
      setShowSuccess(true);
      // automatically hide success screen and return to form after exactly 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
        // reset all inputs back to empty
        setFields({
          FullName: "",
          Email: "",
          Portfolio: "",
          Subject: "",
          message: "",
        });
        setErrors({});
      }, 5000);
    }, 2000);
  };

  //animation variants for the form container
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="become-instructor">
      {showSuccess ? (
        // success message box with fade-in animation
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="success-message-box"
          style={{ textAlign: "center", padding: "4rem 1rem" }}
        >
          <h2>Application Received!</h2>
          <p style={{ marginTop: "0.5rem" }}>
            Thanks for applying, <strong>{fields.FullName}</strong>! Our team
            will review your details and get back to you soon.
          </p>
        </motion.div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
          >
            <h3>
              <span>Teach at Flux</span>
            </h3>
            <h1>
              Shape the next generation of <br /> <span>digital talent</span>
            </h1>
            <p>
              We are looking for senior practitioners across AI, design, dev,
              marketing and more
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* form container */}
            <form onSubmit={handleValidationAndSubmit} noValidate>
              <div>
                <label>Full Name</label>
                <input
                  type="text"
                  name="FullName"
                  value={fields.FullName}
                  onChange={handleTyping}
                />
                {errors.FullName && (
                  <p className="input-error-text">{errors.FullName}</p>
                )}
              </div>

              <div>
                <label>Email</label>
                <input
                  type="email"
                  name="Email"
                  value={fields.Email}
                  onChange={handleTyping}
                />
                {errors.Email && (
                  <p className="input-error-text">{errors.Email}</p>
                )}
              </div>

              <div>
                <label>Linkedin/Portfolio</label>
                <input
                  type="text"
                  name="Portfolio"
                  value={fields.Portfolio}
                  onChange={handleTyping}
                />
                {errors.Portfolio && (
                  <p className="input-error-text">{errors.Portfolio}</p>
                )}
              </div>

              <div>
                <label>Track you want to teach</label>
                <input
                  type="text"
                  name="Subject"
                  value={fields.Subject}
                  onChange={handleTyping}
                />
                {errors.Subject && (
                  <p className="input-error-text">{errors.Subject}</p>
                )}
              </div>

              <div>
                <label>Why you will be a great fit</label>
                <textarea
                  name="message"
                  value={fields.message}
                  onChange={handleTyping}
                />
                {errors.message && (
                  <p className="input-error-text">{errors.message}</p>
                )}
              </div>
              <button type="submit" disabled={isSubmitting}>{isSubmitting ? <p className="btn-spinner"></p>: "Apply as instructor"}</button>
            </form>
          </motion.div>
        </>
      )}
    </div>
  );
}
