import { useState } from "react";

function ContactForm() {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFields({
      ...fields,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }

    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (fields.name.trim() === "") {
      newErrors.name = "Please enter your name.";
    }

    if (fields.email.trim() === "") {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (fields.message.trim() === "") {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSuccess(
      "Your note has been prepared successfully."
    );

    setFields({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <span className="section-eyebrow">
            Correspondence
          </span>

          <h2>Send a Note to the Author</h2>

          <p>
            Have a thought, reflection, or kind word to leave
            behind? Write it here.
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="form-group">
            <label htmlFor="name">Your Name</label>

            <input
              type="text"
              id="name"
              name="name"
              value={fields.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            {errors.name && (
              <span className="form-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />

            {errors.email && (
              <span className="form-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Note</label>

            <textarea
              id="message"
              name="message"
              value={fields.message}
              onChange={handleChange}
              placeholder="Write your thoughts here..."
              rows="6"
            />

            {errors.message && (
              <span className="form-error">
                {errors.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="contact-submit"
          >
            Prepare Note
          </button>

          {success && (
            <div className="form-success">
              {success}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default ContactForm;