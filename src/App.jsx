import React, { useState } from "react";
import "./App.css";

const initialState = {
  fullName: "",
  email: "",
  github: "",
  linkedin: "",
  bio: "",
  theme: "light",
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (values.github.trim() && !values.github.trim().startsWith("https://github.com/")) {
    errors.github = "GitHub URL must start with https://github.com/";
  }

  if (values.linkedin.trim() && !values.linkedin.trim().startsWith("https://linkedin.com/")) {
    errors.linkedin = "LinkedIn URL must start with https://linkedin.com/";
  }

  return errors;
}

export default function App() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [savedMessage, setSavedMessage] = useState("");

  const handleChange = (field) => (e) => {
    const nextValues = { ...values, [field]: e.target.value };
    setValues(nextValues);
    if (touched[field]) {
      setErrors(validate(nextValues));
    }
    setSavedMessage("");
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      github: true,
      linkedin: true,
    });

    if (Object.keys(validationErrors).length === 0) {
      setSavedMessage("Settings saved.");
    } else {
      setSavedMessage("");
    }
  };

  const handleReset = () => {
    setValues(initialState);
    setErrors({});
    setTouched({});
    setSavedMessage("");
  };

  const bioLimit = 200;
  const bioRemaining = bioLimit - values.bio.length;

  return (
    <div className={`page theme-${values.theme}`}>
      <div className="settings-card">
        <header className="settings-header">
          <span className="settings-eyebrow">Account</span>
          <h1>Profile settings</h1>
          <p className="settings-subtitle">
            Update how your profile appears and choose your interface theme.
          </p>
        </header>

        <form className="settings-form" onSubmit={handleSave} noValidate>
          <div className="field-group">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              type="text"
              placeholder="Ada Lovelace"
              value={values.fullName}
              onChange={handleChange("fullName")}
              onBlur={handleBlur("fullName")}
              className={errors.fullName && touched.fullName ? "input-error" : ""}
            />
            {errors.fullName && touched.fullName && (
              <span className="field-error">{errors.fullName}</span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="ada@example.com"
              value={values.email}
              onChange={handleChange("email")}
              onBlur={handleBlur("email")}
              className={errors.email && touched.email ? "input-error" : ""}
            />
            {errors.email && touched.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          <div className="field-row">
            <div className="field-group">
              <label htmlFor="github">GitHub URL</label>
              <input
                id="github"
                type="text"
                placeholder="https://github.com/yourname"
                value={values.github}
                onChange={handleChange("github")}
                onBlur={handleBlur("github")}
                className={errors.github && touched.github ? "input-error" : ""}
              />
              {errors.github && touched.github && (
                <span className="field-error">{errors.github}</span>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="linkedin">LinkedIn URL</label>
              <input
                id="linkedin"
                type="text"
                placeholder="https://linkedin.com/in/yourname"
                value={values.linkedin}
                onChange={handleChange("linkedin")}
                onBlur={handleBlur("linkedin")}
                className={errors.linkedin && touched.linkedin ? "input-error" : ""}
              />
              {errors.linkedin && touched.linkedin && (
                <span className="field-error">{errors.linkedin}</span>
              )}
            </div>
          </div>

          <div className="field-group">
            <div className="bio-label-row">
              <label htmlFor="bio">Short bio</label>
              <span className="bio-counter">{bioRemaining} left</span>
            </div>
            <textarea
              id="bio"
              rows={4}
              maxLength={bioLimit}
              placeholder="Tell people a little about yourself."
              value={values.bio}
              onChange={handleChange("bio")}
            />
          </div>

          <div className="field-group">
            <label htmlFor="theme">Theme</label>
            <div className="theme-select-row">
              <select
                id="theme"
                value={values.theme}
                onChange={handleChange("theme")}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
              <span className={`theme-swatch swatch-${values.theme}`} aria-hidden="true">
                <span className="swatch-dot" />
              </span>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
            <button type="submit" className="btn btn-primary">
              Save changes
            </button>
          </div>

          {savedMessage && <p className="save-confirmation">{savedMessage}</p>}
        </form>
      </div>
    </div>
  );
}
