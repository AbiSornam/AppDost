import React from 'react'

export default function Robot(props){
  // small decorative robot that waves — accessible but decorative
  return (
    <div className={`robot-wrap robot-hover ${props.className || ''}`} aria-hidden="true">
      <svg className="robot" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img">
        {/* body */}
        <g>
          <rect x="18" y="28" width="60" height="44" rx="8" fill="#E6EEF7" stroke="#CBD5E1" />
          <rect x="28" y="36" width="40" height="28" rx="4" fill="white" />
          {/* eye */}
          <circle cx="44" cy="48" r="3.6" fill="#0f172a" opacity="0.9" />
          <circle cx="60" cy="48" r="3.6" fill="#0f172a" opacity="0.9" />
        </g>
        {/* head */}
        <g>
          <rect x="26" y="14" width="44" height="22" rx="6" fill="#6366f1" />
          <circle cx="46" cy="24" r="3" fill="#fff" opacity="0.95" />
        </g>
        {/* left arm (static) */}
        <g>
          <rect x="8" y="40" width="12" height="8" rx="4" fill="#9CA3AF" transform="rotate(-6 8 40)" />
        </g>
        {/* right arm — waving */}
        <g className="robot-arm robot-wave" transform="translate(64,36)">
          <rect x="0" y="6" width="10" height="8" rx="3" fill="#9CA3AF" />
          <circle cx="6" cy="2" r="4" fill="#fef3c7" />
        </g>
        {/* antenna */}
        <g>
          <rect x="46" y="6" width="4" height="8" rx="2" fill="#111827" />
          <circle cx="48" cy="4" r="3" fill="#fb7185" />
        </g>
      </svg>
    </div>
  )
}
