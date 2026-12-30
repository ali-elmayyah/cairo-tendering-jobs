const horizon = 170
const panels = [18, 92, 166, 240, 314]

/** The sun climbs from the horizon to the top of the sky as progress goes from 0 to 1. */
export function Sunrise({ progress }: { progress: number }) {
  return (
    <svg
      viewBox="0 0 390 214"
      className="block w-full overflow-visible lg:absolute lg:bottom-0 lg:right-0 lg:w-[34rem]"
      aria-hidden="true"
    >
      <g className="sun" style={{ transform: `translateY(${-86 * progress}px)` }}>
        <circle cx="236" cy="152" r="62" fill="#ffe3a1" opacity=".28" />
        <circle cx="236" cy="152" r="44" fill="#ffe3a1" opacity=".45" />
        <circle cx="236" cy="152" r="29" fill="#ffb82e" />
      </g>

      <path d="M112 170 164 112l52 58Z" fill="#8d6199" />
      <path d="M164 112l52 58h-34Z" fill="#a9739f" />
      <path d="M14 170 88 84l74 86Z" fill="#6f4f8d" />
      <path d="M88 84l74 86h-46Z" fill="#8c6199" />

      <g fill="#5b4684">
        <path d="M314 170l5-84h8l5 84Z" />
        <path d="M313 86h20l-3-13h-14Z" />
        <path d="M318 73h10l-2-9h-6Z" />
        <path d="M322 64h2V40h-2Z" />
      </g>

      <rect x="-2000" y={horizon} width="4400" height="60" fill="#17305f" />
      {panels.map((x) => (
        <g key={x}>
          <path d={`M${x + 28} 202v9`} stroke="#8fb4ee" strokeWidth="3" />
          <path d={`M${x + 9} 180h48l-9 23H${x}Z`} fill="#2f6bd0" stroke="#a9caff" strokeWidth="1.5" />
          <path
            d={`M${x + 25} 180l-9 23M${x + 41} 180l-9 23M${x + 4.5} 191.5h48`}
            stroke="#a9caff"
            strokeWidth="1"
            fill="none"
          />
        </g>
      ))}
    </svg>
  )
}
