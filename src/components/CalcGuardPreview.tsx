"use client";

import Image from "next/image";
import { useState } from "react";

const screens = [
  "Calculator",
  "Emergency Contacts",
  "Safety Codes",
  "Emergency Features",
] as const;
const codeExamples = [
  ["911", "Email contacts with location"],
  ["300", "Start audio recording"],
  ["400", "Simulate an incoming call"],
  ["500", "Email a safe check-in"],
] as const;
const actions = [
  ["Emergency alert", "Email trusted contacts with GPS coordinates."],
  ["Audio recording", "Record audio for later review."],
  ["Simulated incoming call", "Generate a fake call with a synthesized voice."],
  ["Safe check-in", "Let trusted contacts know you’re safe."],
] as const;

export function CalcGuardPreview() {
  const [screen, setScreen] = useState(0);

  return (
    <div className="project-media calc-media">
      <div className="calc-stage">
        <div className="project-phone calc-phone">
          <div
            className="calc-screen"
            id="calc-screen"
            key={screen}
            aria-live="polite"
          >
            <p className="calc-kicker">CalcGuard</p>
            {screen === 0 ? (
              <>
                <p className="calc-display">0</p>
                <div className="calc-keys" aria-hidden="true">
                  {[
                    "AC",
                    "±",
                    "%",
                    "÷",
                    "7",
                    "8",
                    "9",
                    "×",
                    "4",
                    "5",
                    "6",
                    "−",
                    "1",
                    "2",
                    "3",
                    "+",
                    "0",
                    ".",
                    "=",
                  ].map((key) => (
                    <span
                      key={key}
                      data-operator={"÷×−+=".includes(key)}
                      data-wide={key === "0"}
                    >
                      {key}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3>{screens[screen]}</h3>
                {screen === 1 && (
                  <>
                    <p>Trusted recipients for emergency alerts.</p>
                    <div className="calc-detail">
                      <strong>Example contact</strong>
                      <small>contact@example.com</small>
                    </div>
                    <div className="calc-detail">
                      <strong>Local storage</strong>
                      <small>
                        Contact settings are stored securely on the device.
                      </small>
                    </div>
                  </>
                )}
                {screen === 2 && (
                  <>
                    <p>Default codes from the app. Configurable in settings.</p>
                    <dl className="calc-codes">
                      {codeExamples.map(([code, action]) => (
                        <div key={code}>
                          <dt>{code}</dt>
                          <dd>{action}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
                {screen === 3 && (
                  <ul className="calc-features">
                    {actions.map(([name, detail]) => (
                      <li key={name}>
                        <strong>{name}</strong>
                        <small>{detail}</small>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        </div>
        <figure className="calc-submission">
          <Image
            src="/projects/calcguard-devpost.webp"
            width={850}
            height={557}
            alt="Original CalcGuard HackViolet submission artwork with an illustration of the calculator"
          />
          <figcaption>Original HackViolet submission artwork</figcaption>
        </figure>
      </div>
      <div
        className="calc-tabs"
        role="group"
        aria-label="CalcGuard preview screens"
      >
        {screens.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={screen === index}
            aria-controls="calc-screen"
            onClick={() => setScreen(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="project-media-caption">
        Interface reconstruction · Simulation only
      </p>
    </div>
  );
}
