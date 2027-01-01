import React, { useRef } from 'react';

export default function SegmentedControl({ label, options, value, onChange }) {
  const optionRefs = useRef([]);
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  const handleKeyDown = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else {
      return;
    }

    event.preventDefault();
    onChange(options[nextIndex].value);
    optionRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className="segmented-control"
      role="radiogroup"
      aria-label={label}
      style={{
        gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`,
        '--segment-count': options.length,
        '--segment-width': `calc(${100 / options.length}% - ${8 / options.length}px)`,
        '--indicator-offset': `${selectedIndex * 100}%`,
      }}
    >
      <span className="segmented-indicator" aria-hidden="true" />
      {options.map(({ value: optionValue, label: optionLabel, Icon }, index) => {
        const selected = optionValue === value;
        return (
          <button
            key={optionValue}
            ref={(element) => {
              optionRefs.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(optionValue)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`segment-option ${selected ? 'segment-option-selected' : ''}`}
          >
            {Icon && <Icon className="h-4 w-4 shrink-0" />}
            <span>{optionLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
