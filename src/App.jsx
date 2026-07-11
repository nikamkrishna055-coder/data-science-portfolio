import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import "./App.css";

/* =========================================================================
   ICONS
   Small inline SVGs so the UI needs no external icon library.
   ========================================================================= */

const iconProps = {
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const IconUser = (p) => (
  <svg {...iconProps} {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
  </svg>
);
const IconBriefcase = (p) => (
  <svg {...iconProps} {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M3 12h18" />
  </svg>
);
const IconInfo = (p) => (
  <svg {...iconProps} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5M12 7.5v.01" />
  </svg>
);
const IconSliders = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h13M20 18h0" />
    <circle cx="16" cy="6" r="2" />
    <circle cx="8" cy="12" r="2" />
    <circle cx="17" cy="18" r="2" />
  </svg>
);
const IconShield = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M12 3l8 3.5v5.5c0 4.6-3.2 8.3-8 9.5-4.8-1.2-8-4.9-8-9.5V6.5L12 3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
const IconCamera = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M4 8h3l2-2h6l2 2h3v11H4z" />
    <circle cx="12" cy="13.5" r="3.5" />
  </svg>
);
const IconCheck = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const IconX = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const IconEye = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const IconEyeOff = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M3 3l18 18" />
    <path d="M10.6 5.2A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.7 17.7 0 0 1-3.2 4.1M6.6 6.6C4 8.3 2 12 2 12s3.6 7 10 7c1.4 0 2.6-.3 3.7-.8" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);
const IconMail = (p) => (
  <svg {...iconProps} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
const IconPhone = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M6 3h3l1.5 4.5L8.5 9a12 12 0 0 0 6.5 6.5l1.5-2L21 15v3a2 2 0 0 1-2 2C10.5 20 4 13.5 4 5a2 2 0 0 1 2-2z" />
  </svg>
);
const IconGithub = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.35 4.68-4.58 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
  </svg>
);
const IconLinkedin = (p) => (
  <svg {...iconProps} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7.5 10v6.5M7.5 7.2v.01M12 16.5V13c0-1.4.8-2.4 2.2-2.4 1.3 0 1.8 1 1.8 2.4v3.5" />
  </svg>
);
const IconGlobe = (p) => (
  <svg {...iconProps} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.4 2.4 3.6 5.4 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.4-3.6-9s1.2-6.6 3.6-9z" />
  </svg>
);
const IconMapPin = (p) => (
  <svg {...iconProps} {...p}>
    <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.3" />
  </svg>
);
const IconLock = (p) => (
  <svg {...iconProps} {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
  </svg>
);

/* =========================================================================
   CONSTANTS
   ========================================================================= */

const COUNTRIES = [
  "India", "United States", "United Kingdom", "Canada", "Germany",
  "Australia", "Singapore", "United Arab Emirates", "Netherlands",
  "Ireland", "France", "Brazil", "Japan", "Other",
];

const SECTIONS = [
  { id: "personal", label: "Personal", Icon: IconUser },
  { id: "professional", label: "Professional", Icon: IconBriefcase },
  { id: "about", label: "About", Icon: IconInfo },
  { id: "preferences", label: "Preferences", Icon: IconSliders },
  { id: "security", label: "Security", Icon: IconShield },
];

const BIO_LIMIT = 300;

const DEFAULT_PROFILE = {
  fullName: "Priya Desai",
  email: "priya.desai@example.com",
  phone: "9876543210",
  country: "India",
  city: "Bengaluru",
  github: "https://github.com/priyadesai",
  linkedin: "https://linkedin.com/in/priyadesai",
  portfolio: "https://priyadesai.dev",
  currentRole: "Data Scientist",
  bio: "Data scientist focused on predictive modelling and customer analytics. I like turning messy data into decisions people can act on.",
  skills: ["Python", "SQL", "Pandas", "scikit-learn"],
  yearsExperience: 3,
  theme: "dark",
  emailNotifications: true,
  publicProfile: true,
  autoSave: false,
  twoFactorEnabled: false,
  online: true,
  avatarSrc: null,
};

/* =========================================================================
   VALIDATION
   ========================================================================= */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateProfile(data) {
  const errors = {};

  const name = data.fullName.trim();
  if (!name) errors.fullName = "Full name is required.";
  else if (name.length < 3) errors.fullName = "Must be at least 3 characters.";

  const email = data.email.trim();
  if (!email) errors.email = "Email address is required.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address.";

  const phone = data.phone.trim();
  if (phone && !/^\d+$/.test(phone)) errors.phone = "Digits only, no spaces or symbols.";

  const github = data.github.trim();
  if (github && !github.startsWith("https://github.com/")) {
    errors.github = "Must start with https://github.com/";
  }

  const linkedin = data.linkedin.trim();
  if (linkedin && !linkedin.startsWith("https://linkedin.com/")) {
    errors.linkedin = "Must start with https://linkedin.com/";
  }

  const portfolio = data.portfolio.trim();
  if (portfolio && !portfolio.startsWith("https://")) {
    errors.portfolio = "Must start with https://";
  }

  if (data.bio.length > BIO_LIMIT) errors.bio = `Bio cannot exceed ${BIO_LIMIT} characters.`;

  return errors;
}

const initials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "?";

/* =========================================================================
   REUSABLE PRIMITIVES
   ========================================================================= */

function FormField({ id, label, error, hint, icon, required, children }) {
  const messageId = error || hint ? `${id}-message` : undefined;
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && <span className="required-dot" aria-hidden="true">*</span>}
      </label>
      <div className={`input-shell ${icon ? "has-icon" : ""} ${error ? "has-error" : ""}`}>
        {icon && <span className="input-icon" aria-hidden="true">{icon}</span>}
        {React.cloneElement(children, {
          "aria-invalid": !!error,
          "aria-describedby": messageId,
        })}
      </div>
      {error ? (
        <span id={messageId} className="field-message field-message-error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span id={messageId} className="field-message field-message-hint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

function ToggleSwitch({ id, checked, onChange, label, description }) {
  return (
    <div className="toggle-row">
      <div className="toggle-copy">
        <span className="toggle-label" id={`${id}-label`}>{label}</span>
        {description && <span className="toggle-description">{description}</span>}
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        className={`toggle-switch ${checked ? "is-on" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
}

function TagInput({ id, tags, onAdd, onRemove }) {
  const [value, setValue] = useState("");

  const commit = () => {
    const clean = value.trim();
    if (!clean) return;
    const exists = tags.some((t) => t.toLowerCase() === clean.toLowerCase());
    if (!exists) onAdd(clean);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commit();
    } else if (e.key === "Backspace" && !value && tags.length) {
      onRemove(tags[tags.length - 1]);
    }
  };

  return (
    <div className="tag-input">
      <ul className="tag-list" aria-label="Skills">
        {tags.map((tag) => (
          <li className="tag-chip" key={tag}>
            <span>{tag}</span>
            <button
              type="button"
              className="tag-remove"
              aria-label={`Remove ${tag}`}
              onClick={() => onRemove(tag)}
            >
              <IconX width={12} height={12} strokeWidth={2.2} />
            </button>
          </li>
        ))}
      </ul>
      <input
        id={id}
        type="text"
        className="tag-text-input"
        placeholder={tags.length ? "Add another skill…" : "e.g. Python, SQL, Tableau"}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={commit}
        aria-describedby={`${id}-hint`}
      />
      <span id={`${id}-hint`} className="field-message field-message-hint">
        Press Enter or comma to add a skill.
      </span>
    </div>
  );
}

function Spinner({ label = "Loading" }) {
  return <span className="spinner" role="status" aria-label={label} />;
}

function Toast({ message, leaving }) {
  return (
    <div className={`toast ${leaving ? "toast-leave" : ""}`} role="status" aria-live="polite">
      <span className="toast-icon"><IconCheck width={16} height={16} /></span>
      <span>{message}</span>
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function ProfileHeader({ draft, onAvatarChange, onToggleOnline, fileInputRef }) {
  return (
    <section className="header-card glass-card" aria-label="Profile overview">
      <div className="avatar-block">
        <div className="avatar" aria-hidden={false}>
          {draft.avatarSrc ? (
            <img src={draft.avatarSrc} alt={`${draft.fullName}'s profile photo`} />
          ) : (
            <span className="avatar-initials">{initials(draft.fullName)}</span>
          )}
        </div>
        <button
          type="button"
          className="avatar-edit"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Change profile photo"
        >
          <IconCamera width={16} height={16} />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="visually-hidden"
          onChange={onAvatarChange}
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>

      <div className="header-copy">
        <h1 className="header-name">{draft.fullName || "Your name"}</h1>
        <p className="header-role">{draft.currentRole || "Add a current role"}</p>
      </div>

      <button
        type="button"
        className={`status-pill ${draft.online ? "is-online" : "is-away"}`}
        aria-pressed={draft.online}
        onClick={onToggleOnline}
      >
        <span className="status-dot" aria-hidden="true" />
        {draft.online ? "Online" : "Away"}
      </button>
    </section>
  );
}

/* =========================================================================
   SECTION NAV
   ========================================================================= */

function SectionNav({ active, onSelect }) {
  const activeIndex = SECTIONS.findIndex((s) => s.id === active);
  const tabRefs = useRef([]);

  const focusTab = (index) => {
    const wrapped = (index + SECTIONS.length) % SECTIONS.length;
    onSelect(SECTIONS[wrapped].id);
    tabRefs.current[wrapped]?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusTab(activeIndex + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusTab(activeIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusTab(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusTab(SECTIONS.length - 1);
    }
  };

  return (
    <nav className="section-nav glass-card" aria-label="Settings sections">
      <div
        className="section-nav-indicator"
        style={{ transform: `translateY(${activeIndex * 100}%)` }}
        aria-hidden="true"
      />
      <ul role="tablist" aria-orientation="vertical" onKeyDown={handleKeyDown}>
        {SECTIONS.map(({ id, label, Icon }, index) => (
          <li key={id}>
            <button
              type="button"
              ref={(node) => (tabRefs.current[index] = node)}
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls={`panel-${id}`}
              tabIndex={active === id ? 0 : -1}
              className={`section-nav-item ${active === id ? "is-active" : ""}`}
              onClick={() => onSelect(id)}
            >
              <Icon width={17} height={17} />
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* =========================================================================
   SECTION PANELS
   ========================================================================= */

function PersonalSection({ draft, errors, onChange, onBlur }) {
  return (
    <div className="field-grid">
      <FormField id="fullName" label="Full name" required error={errors.fullName} icon={<IconUser width={16} height={16} />}>
        <input
          id="fullName"
          type="text"
          value={draft.fullName}
          onChange={onChange("fullName")}
          onBlur={onBlur("fullName")}
          autoComplete="name"
        />
      </FormField>

      <FormField id="email" label="Email address" required error={errors.email} icon={<IconMail width={16} height={16} />}>
        <input
          id="email"
          type="email"
          value={draft.email}
          onChange={onChange("email")}
          onBlur={onBlur("email")}
          autoComplete="email"
        />
      </FormField>

      <FormField id="phone" label="Phone number" error={errors.phone} icon={<IconPhone width={16} height={16} />}>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          value={draft.phone}
          onChange={onChange("phone")}
          onBlur={onBlur("phone")}
          autoComplete="tel"
        />
      </FormField>

      <FormField id="country" label="Country" icon={<IconMapPin width={16} height={16} />}>
        <select id="country" value={draft.country} onChange={onChange("country")}>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FormField>

      <FormField id="city" label="City">
        <input id="city" type="text" value={draft.city} onChange={onChange("city")} autoComplete="address-level2" />
      </FormField>
    </div>
  );
}

function ProfessionalSection({ draft, errors, onChange, onBlur }) {
  return (
    <div className="field-grid">
      <FormField id="github" label="GitHub URL" error={errors.github} hint={!errors.github ? "https://github.com/username" : undefined} icon={<IconGithub width={16} height={16} />}>
        <input id="github" type="url" value={draft.github} onChange={onChange("github")} onBlur={onBlur("github")} />
      </FormField>

      <FormField id="linkedin" label="LinkedIn URL" error={errors.linkedin} hint={!errors.linkedin ? "https://linkedin.com/in/username" : undefined} icon={<IconLinkedin width={16} height={16} />}>
        <input id="linkedin" type="url" value={draft.linkedin} onChange={onChange("linkedin")} onBlur={onBlur("linkedin")} />
      </FormField>

      <FormField id="portfolio" label="Portfolio URL" error={errors.portfolio} hint={!errors.portfolio ? "https://yourdomain.com" : undefined} icon={<IconGlobe width={16} height={16} />}>
        <input id="portfolio" type="url" value={draft.portfolio} onChange={onChange("portfolio")} onBlur={onBlur("portfolio")} />
      </FormField>

      <FormField id="currentRole" label="Current role" icon={<IconBriefcase width={16} height={16} />}>
        <input id="currentRole" type="text" value={draft.currentRole} onChange={onChange("currentRole")} />
      </FormField>
    </div>
  );
}

function AboutSection({ draft, errors, onChange, onAddSkill, onRemoveSkill }) {
  const remaining = BIO_LIMIT - draft.bio.length;
  return (
    <div className="field-grid field-grid-single">
      <FormField
        id="bio"
        label="Short bio"
        error={errors.bio}
        hint={!errors.bio ? `${remaining} characters left` : undefined}
      >
        <textarea id="bio" rows={4} maxLength={BIO_LIMIT} value={draft.bio} onChange={onChange("bio")} />
      </FormField>

      <div className="form-field">
        <label htmlFor="skills-input">Skills</label>
        <TagInput id="skills-input" tags={draft.skills} onAdd={onAddSkill} onRemove={onRemoveSkill} />
      </div>

      <div className="form-field">
        <label htmlFor="yearsExperience">
          Years of experience <span className="range-value">{draft.yearsExperience}</span>
        </label>
        <input
          id="yearsExperience"
          type="range"
          min="0"
          max="20"
          step="1"
          value={draft.yearsExperience}
          onChange={onChange("yearsExperience")}
          className="range-input"
          style={{ "--range-percent": `${(draft.yearsExperience / 20) * 100}%` }}
        />
      </div>
    </div>
  );
}

function PreferencesSection({ draft, onChange, onToggle }) {
  return (
    <div className="field-grid field-grid-single">
      <FormField id="theme" label="Theme">
        <select id="theme" value={draft.theme} onChange={onChange("theme")}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </FormField>

      <div className="toggle-list">
        <ToggleSwitch
          id="emailNotifications"
          checked={draft.emailNotifications}
          onChange={onToggle("emailNotifications")}
          label="Email notifications"
          description="Get emailed about comments and profile activity."
        />
        <ToggleSwitch
          id="publicProfile"
          checked={draft.publicProfile}
          onChange={onToggle("publicProfile")}
          label="Public profile"
          description="Let visitors view your portfolio without an account."
        />
        <ToggleSwitch
          id="autoSave"
          checked={draft.autoSave}
          onChange={onToggle("autoSave")}
          label="Auto save"
          description="Automatically save drafts of project write-ups."
        />
      </div>
    </div>
  );
}

function SecuritySection({ draft, onToggle, onOpenPasswordModal }) {
  return (
    <div className="field-grid field-grid-single">
      <div className="security-row glass-card-inset">
        <div className="toggle-copy">
          <span className="toggle-label"><IconLock width={15} height={15} /> Password</span>
          <span className="toggle-description">Last changed a while ago. Use a strong, unique password.</span>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onOpenPasswordModal}>
          Change password
        </button>
      </div>

      <div className="security-row glass-card-inset">
        <ToggleSwitch
          id="twoFactorEnabled"
          checked={draft.twoFactorEnabled}
          onChange={onToggle("twoFactorEnabled")}
          label="Two-factor authentication"
          description="Require a verification code in addition to your password."
        />
      </div>
    </div>
  );
}

/* =========================================================================
   PASSWORD MODAL
   ========================================================================= */

function PasswordModal({ isOpen, onClose }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [reveal, setReveal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [touched, setTouched] = useState(false);
  const firstFieldRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setCurrent("");
      setNext("");
      setConfirm("");
      setReveal(false);
      setSubmitting(false);
      setSuccess(false);
      setTouched(false);
      const t = setTimeout(() => firstFieldRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape" && !submitting) onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const errors = {};
  if (!current) errors.current = "Enter your current password.";
  if (!next) errors.next = "Enter a new password.";
  else if (next.length < 8) errors.next = "Must be at least 8 characters.";
  if (!confirm) errors.confirm = "Confirm your new password.";
  else if (confirm !== next) errors.confirm = "Passwords do not match.";
  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setTimeout(onClose, 1100);
    }, 1000);
  };

  const inputType = reveal ? "text" : "password";

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && !submitting && onClose()}>
      <div className="modal-card glass-card" role="dialog" aria-modal="true" aria-labelledby="password-modal-title">
        <div className="modal-header">
          <h2 id="password-modal-title">Change password</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog" disabled={submitting}>
            <IconX width={16} height={16} />
          </button>
        </div>

        {success ? (
          <div className="modal-success">
            <span className="modal-success-icon"><IconCheck width={22} height={22} /></span>
            <p>Password updated successfully.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <FormField id="current-password" label="Current password" error={touched ? errors.current : undefined}>
              <input
                ref={firstFieldRef}
                id="current-password"
                type={inputType}
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                autoComplete="current-password"
              />
            </FormField>

            <FormField id="new-password" label="New password" error={touched ? errors.next : undefined} hint={!touched ? "At least 8 characters" : undefined}>
              <input
                id="new-password"
                type={inputType}
                value={next}
                onChange={(e) => setNext(e.target.value)}
                autoComplete="new-password"
              />
            </FormField>

            <FormField id="confirm-password" label="Confirm new password" error={touched ? errors.confirm : undefined}>
              <input
                id="confirm-password"
                type={inputType}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
              />
            </FormField>

            <label className="reveal-toggle">
              <input type="checkbox" checked={reveal} onChange={(e) => setReveal(e.target.checked)} />
              {reveal ? <IconEyeOff width={15} height={15} /> : <IconEye width={15} height={15} />}
              Show passwords
            </label>

            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? <Spinner label="Updating password" /> : "Update password"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   ACTION BAR
   ========================================================================= */

function ActionBar({ isValid, isSaving, isDirty, isDefault, onReset, onCancel }) {
  return (
    <div className="action-bar glass-card">
      <span className="action-bar-status">
        {isSaving ? "Saving changes…" : isDirty ? "You have unsaved changes." : "All changes saved."}
      </span>
      <div className="action-bar-buttons">
        <button type="button" className="btn btn-ghost" onClick={onReset} disabled={isDefault || isSaving}>
          Reset
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={!isDirty || isSaving}>
          Cancel
        </button>
        <button type="submit" form="settings-form" className="btn btn-primary" disabled={!isValid || isSaving}>
          {isSaving ? <Spinner label="Saving changes" /> : "Save changes"}
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   APP
   ========================================================================= */

export default function App() {
  const [savedProfile, setSavedProfile] = useState(DEFAULT_PROFILE);
  const [draft, setDraft] = useState(DEFAULT_PROFILE);
  const [activeSection, setActiveSection] = useState("personal");
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [isPasswordModalOpen, setPasswordModalOpen] = useState(false);
  const fileInputRef = useRef(null);
  const toastTimers = useRef([]);

  const errors = useMemo(() => validateProfile(draft), [draft]);
  const isValid = Object.keys(errors).length === 0;
  const isDirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(savedProfile), [draft, savedProfile]);
  const isDefault = useMemo(() => JSON.stringify(draft) === JSON.stringify(DEFAULT_PROFILE), [draft]);

  useEffect(() => () => toastTimers.current.forEach(clearTimeout), []);

  const showToast = useCallback((message) => {
    toastTimers.current.forEach(clearTimeout);
    setToast({ message, leaving: false });
    const t1 = setTimeout(() => setToast((t) => (t ? { ...t, leaving: true } : t)), 2600);
    const t2 = setTimeout(() => setToast(null), 2950);
    toastTimers.current = [t1, t2];
  }, []);

  const handleChange = useCallback(
    (field) => (e) => {
      const { type, checked, value } = e.target;
      const parsedValue =
        type === "checkbox" ? checked : type === "range" || type === "number" ? Number(value) : value;
      setDraft((prev) => ({ ...prev, [field]: parsedValue }));
    },
    []
  );

  const addSkill = useCallback((skill) => {
    setDraft((prev) => ({ ...prev, skills: [...prev.skills, skill] }));
  }, []);

  const removeSkill = useCallback((skill) => {
    setDraft((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  }, []);

  const handleBlur = useCallback(
    (field) => () => {
      setDraft((prev) => {
        const value = prev[field];
        if (typeof value !== "string") return prev;
        const trimmed = value.trim();
        return trimmed === value ? prev : { ...prev, [field]: trimmed };
      });
    },
    []
  );

  const handleToggle = useCallback(
    (field) => (value) => setDraft((prev) => ({ ...prev, [field]: value })),
    []
  );

  const handleToggleOnline = useCallback(() => {
    setDraft((prev) => ({ ...prev, online: !prev.online }));
  }, []);

  const handleAvatarChange = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setDraft((prev) => ({ ...prev, avatarSrc: reader.result }));
    reader.readAsDataURL(file);
  }, []);

  const handleSave = useCallback(
    (e) => {
      e.preventDefault();
      if (Object.keys(validateProfile(draft)).length > 0) return;
      setIsSaving(true);
      setTimeout(() => {
        setSavedProfile(draft);
        setIsSaving(false);
        showToast("Profile updated successfully.");
      }, 1200);
    },
    [draft, showToast]
  );

  const handleReset = useCallback(() => setDraft(DEFAULT_PROFILE), []);
  const handleCancel = useCallback(() => setDraft(savedProfile), [savedProfile]);

  return (
    <div className={`app theme-${draft.theme}`}>
      <div className="app-backdrop" aria-hidden="true" />
      <div className="settings-shell">
        <ProfileHeader
          draft={draft}
          onAvatarChange={handleAvatarChange}
          onToggleOnline={handleToggleOnline}
          fileInputRef={fileInputRef}
        />

        <div className="settings-body">
          <SectionNav active={activeSection} onSelect={setActiveSection} />

          <form id="settings-form" className="settings-panel glass-card" onSubmit={handleSave} noValidate>
            <div role="tabpanel" id="panel-personal" aria-labelledby="tab-personal" hidden={activeSection !== "personal"}>
              <h2 className="panel-title">Personal information</h2>
              <PersonalSection draft={draft} errors={errors} onChange={handleChange} onBlur={handleBlur} />
            </div>

            <div role="tabpanel" id="panel-professional" aria-labelledby="tab-professional" hidden={activeSection !== "professional"}>
              <h2 className="panel-title">Professional information</h2>
              <ProfessionalSection draft={draft} errors={errors} onChange={handleChange} onBlur={handleBlur} />
            </div>

            <div role="tabpanel" id="panel-about" aria-labelledby="tab-about" hidden={activeSection !== "about"}>
              <h2 className="panel-title">About</h2>
              <AboutSection
                draft={draft}
                errors={errors}
                onChange={handleChange}
                onAddSkill={addSkill}
                onRemoveSkill={removeSkill}
              />
            </div>

            <div role="tabpanel" id="panel-preferences" aria-labelledby="tab-preferences" hidden={activeSection !== "preferences"}>
              <h2 className="panel-title">Preferences</h2>
              <PreferencesSection draft={draft} onChange={handleChange} onToggle={handleToggle} />
            </div>

            <div role="tabpanel" id="panel-security" aria-labelledby="tab-security" hidden={activeSection !== "security"}>
              <h2 className="panel-title">Security</h2>
              <SecuritySection draft={draft} onToggle={handleToggle} onOpenPasswordModal={() => setPasswordModalOpen(true)} />
            </div>
          </form>
        </div>

        <ActionBar
          isValid={isValid}
          isSaving={isSaving}
          isDirty={isDirty}
          isDefault={isDefault}
          onReset={handleReset}
          onCancel={handleCancel}
        />
      </div>

      {toast && <Toast message={toast.message} leaving={toast.leaving} />}
      <PasswordModal isOpen={isPasswordModalOpen} onClose={() => setPasswordModalOpen(false)} />
    </div>
  );
}
