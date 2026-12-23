// Six studies in repetition. Each uses the same coordinate system as the project plates.
export function Plate({ index }) {
  return (
    <svg className={'plate plate' + index} viewBox="-250 -155 500 310" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.45">
        {Array.from({ length: 44 }, (_, i) => {
          const t = i / 43;
          switch (index) {
            case 0:
              return (
                <rect
                  key={i}
                  x="-92"
                  y="-92"
                  width="184"
                  height="184"
                  rx={12 + t * 55}
                  transform={'rotate(' + i * 2 + ') scale(' + (1.09 - t * 0.69) + ')'}
                />
              );
            case 1:
              return (
                <path
                  key={i}
                  d={
                    'M-192 ' +
                    (t * 155 - 66) +
                    ' Q-90 ' +
                    (-260 + t * 470) +
                    ' 0 0 T192 ' +
                    (t * 155 - 66)
                  }
                />
              );
            case 2:
              return (
                <ellipse key={i} rx="131" ry="41" transform={'rotate(' + 180 * t + ')'} />
              );
            case 3:
              return (
                <path
                  key={i}
                  d="M-24 -94 -116 0 -24 94 M24 -94 116 0 24 94"
                  transform={'translate(' + (100 * t - 50) + ' 0)'}
                />
              );
            case 4:
              return (
                <path
                  key={i}
                  d="M-140 0 0 -53 140 0 0 53Z"
                  transform={'translate(0 ' + (144 * t - 72) + ')'}
                />
              );
            default:
              return (
                <circle
                  key={i}
                  cx={(88 * Math.cos(t * 6.28)).toFixed(3)}
                  cy={(50 * Math.sin(t * 6.28)).toFixed(3)}
                  r="75"
                />
              );
          }
        })}
      </g>
    </svg>
  );
}
