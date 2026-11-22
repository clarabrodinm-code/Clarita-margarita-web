const items = [
  { title: "Flores naturales y conscientes", icon: "flower" },
  { title: "Diseños únicos, hechos con amor", icon: "stem" },
  { title: "Cada detalle importa", icon: "hand" },
  { title: "Arte floral con alma", icon: "daisy" },
] as const;

export function ValuesBand() {
  return (
    <section className="band" aria-label="Manera de trabajar">
      <div className="wrap band-inner">
        {items.map((item) => (
          <div className="band-item" key={item.title}>
            <Icon name={item.icon} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Icon({ name }: { name: (typeof items)[number]["icon"] }) {
  if (name === "flower") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="13" r="2.1" />
        <circle cx="16" cy="7.2" r="3" />
        <circle cx="21.6" cy="11" r="3" />
        <circle cx="19.4" cy="17.2" r="3" />
        <circle cx="12.6" cy="17.2" r="3" />
        <circle cx="10.4" cy="11" r="3" />
      </svg>
    );
  }
  if (name === "stem") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 28V12" />
        <path d="M16 20c-6-.6-8.2-6-6-10 5 .4 7.2 5.2 6 10z" />
        <path d="M16 18c6-.6 8.2-6 6-10-5 .4-7.2 5.2-6 10z" />
      </svg>
    );
  }
  if (name === "hand") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 18.5V14a1.6 1.6 0 0 1 3.2 0v4.2" />
        <path d="M11.2 16.2V11a1.6 1.6 0 0 1 3.2 0v6" />
        <path d="M14.4 15.2V12a1.6 1.6 0 0 1 3.2 0v6.2" />
        <path d="M17.6 16.5v-2.2a1.6 1.6 0 0 1 3.2 0V20c0 4.2-3.2 7.2-7.6 7.2-3.6 0-6.4-2.2-6.4-5.4 0-1.6 1-2.8 2.4-3.1" />
        <path d="M15.2 9.2c.5-1.5 2.6-1.5 3.1 0 .4 1.1-.5 2-1.55 2.8C15.7 11.2 14.8 10.3 15.2 9.2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="2.3" />
      <path d="M16 5.5v4.2M16 22.3V26.5M5.5 16h4.2M22.3 16H26.5M8.4 8.4l3 3M20.6 20.6l3 3M23.6 8.4l-3 3M11.4 20.6l-3 3" />
    </svg>
  );
}
