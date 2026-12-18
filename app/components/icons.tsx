/** Decorative line icons; the surrounding link or button carries the accessible name. */

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3.6 20.4l1.25-4.15A8.6 8.6 0 1 1 8 19.3l-4.4 1.1z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="M9.2 7.6c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.25s.97 2.6 1.1 2.79c.13.18 1.86 2.97 4.6 4.05 2.28.9 2.74.72 3.24.67.5-.04 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.31l-1.82-.9c-.25-.09-.43-.13-.61.14-.18.27-.7.9-.86 1.08-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.72-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.55l.4-.47c.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47L9.2 7.6z"
      />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" strokeLinecap="round" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 20.5v-7h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a20 20 0 0 0-2.4-.1c-2.3 0-3.8 1.4-3.8 4v2.2H9v3h2.4v7" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

/* Services workflow — thin line pictograms in the spirit of the Nowy Styl service icons */
const pictogram = {
  viewBox: "0 0 48 48",
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function RequestIcon() {
  return (
    <svg {...pictogram}>
      <path d="M8 9h32a2 2 0 0 1 2 2v21a2 2 0 0 1-2 2H21l-8 7v-7H8a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z" />
      <circle cx="16" cy="21.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="24" cy="21.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="32" cy="21.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function RequirementsIcon() {
  return (
    <svg {...pictogram}>
      <rect x="10" y="8" width="28" height="35" rx="2" />
      <rect x="18" y="5" width="12" height="6" rx="1.5" />
      <path d="M15 20l2 2 4-4M25 20h8M15 29l2 2 4-4M25 29h8M16 37h4M25 37h8" />
    </svg>
  );
}

export function SelectionIcon() {
  return (
    <svg {...pictogram}>
      <rect x="15" y="5" width="18" height="17" rx="3" />
      <rect x="11" y="24" width="26" height="4" rx="2" />
      <path d="M9 18v8M39 18v8M24 22v2M24 28v8M14 40l10-4 10 4" />
      <circle cx="14" cy="42" r="1.5" />
      <circle cx="34" cy="42" r="1.5" />
    </svg>
  );
}

export function AgreementIcon() {
  return (
    <svg {...pictogram}>
      <path d="M12 5h18l8 8v30H12z" />
      <path d="M30 5v8h8M17 18h12M17 24h16M17 30h10" />
      <path d="M17 38c1.5-3 3-3 4 0s2.5 3 4 0 2.5-2.5 4 0 2 1 4 0" />
    </svg>
  );
}

export function SupplyIcon() {
  return (
    <svg {...pictogram}>
      <path d="M24 5l17 8v22l-17 8-17-8V13z" />
      <path d="M7 13l17 8 17-8M24 21v22M15.5 9l17 8v7" />
    </svg>
  );
}

/* About Company — supply lines and stages of supply, same line pictograms as the Services workflow */
export function OfficeFurnitureIcon() {
  return (
    <svg {...pictogram}>
      <rect x="15" y="6" width="18" height="12" rx="1.5" />
      <path d="M24 18v4M4 22h40M7 22v20M41 22v20M27 22v14h14M27 29h14" />
    </svg>
  );
}

export function DurableGoodsIcon() {
  return (
    <svg {...pictogram}>
      <rect x="11" y="5" width="26" height="36" rx="1.5" />
      <path d="M11 17h26M11 29h26M21 11h6M21 23h6M21 35h6M14 41v3M34 41v3" />
    </svg>
  );
}

export function InstitutionIcon() {
  return (
    <svg {...pictogram}>
      <path d="M5 17L24 6l19 11zM7 42h34M5 46h38M11 21v17M19 21v17M29 21v17M37 21v17M9 38h30M9 21h30" />
    </svg>
  );
}

export function OfficeEquipmentIcon() {
  return (
    <svg {...pictogram}>
      <path d="M14 16V6h20v10M14 35H9a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3h-5" />
      <rect x="14" y="28" width="20" height="15" rx="1" />
      <path d="M18 33h12M18 38h8M35 22h2" />
    </svg>
  );
}

export function PurchasingIcon() {
  return (
    <svg {...pictogram}>
      <path d="M4 7h6l5 23h23l5-16H12" />
      <circle cx="18" cy="38" r="3" />
      <circle cx="35" cy="38" r="3" />
      <path d="M20 22h16" />
    </svg>
  );
}

export function TransportIcon() {
  return (
    <svg {...pictogram}>
      <path d="M4 11h25v22H4zM29 18h8l7 8v7H29M33 18v8h11" />
      <circle cx="12" cy="37.5" r="4" />
      <circle cx="36" cy="37.5" r="4" />
    </svg>
  );
}

export function WarehouseIcon() {
  return (
    <svg {...pictogram}>
      <path d="M4 18L24 7l20 11v25H4z" />
      <path d="M12 43V25h24v18M12 31h24M12 37h24" />
    </svg>
  );
}

export function AssemblyIcon() {
  return (
    <svg {...pictogram}>
      <rect x="6" y="26" width="17" height="16" rx="1" />
      <rect x="25" y="26" width="17" height="16" rx="1" />
      <rect x="15.5" y="8" width="17" height="16" rx="1" />
      <path d="M12 26v6h5v-6M31 26v6h5v-6M21.5 8v6h5V8" />
    </svg>
  );
}

export function DeliveryIcon() {
  return (
    <svg {...pictogram}>
      <path d="M24 44S10 31.5 10 19a14 14 0 0 1 28 0c0 12.5-14 25-14 25z" />
      <path d="M17 16l7-4 7 4v8l-7 4-7-4zM17 16l7 4 7-4M24 20v8" />
    </svg>
  );
}

export function InstallationIcon() {
  return (
    <svg {...pictogram}>
      <path d="M33 5a10 10 0 0 0-9.4 13.4L6.5 35.5a4 4 0 0 0 5.7 5.7l17.1-17.1A10 10 0 0 0 42.6 13l-6 6-6-1-1-6 6-6A10 10 0 0 0 33 5z" />
      <circle cx="9.3" cy="38.4" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
