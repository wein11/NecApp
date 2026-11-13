import CardSwap, { Card } from './CardSwap';

// Pila de productos: los productos principales y el resto del catálogo de Vicon.
// Con foto real cuando hay una que corresponda; si no, una tarjeta de texto con la
// descripción. Las fichas enlazan a su página; el catálogo va al formulario con el
// producto preseleccionado (data-consult, ver scripts/consult.ts).
export default function ProductStack({ items, label }) {
  return (
    <CardSwap
      width={460}
      height={340}
      cardDistance={50}
      verticalDistance={56}
      delay={3600}
      theme="necapp"
      cardRadius={0}
      dim={0.45}
      ariaLabel={label}
    >
      {items.map((item) => (
        <Card key={item.title}>
          <a className="stack-card" href={item.href} data-consult={item.consult} draggable={false}>
            <span className="stack-head">
              <span className="stack-title">{item.title}</span>
              <span className="stack-tag">{item.tag}</span>
            </span>
            {item.image ? (
              <span className="stack-media">
                <img src={item.image} alt={item.alt} draggable={false} loading="lazy" />
              </span>
            ) : (
              <span className="stack-media stack-media--text">
                <img className="stack-logo" src="/brand/vicon-white.svg" alt="" draggable={false} width="559" height="144" />
                <span className="stack-text">{item.text}</span>
                {item.action && <span className="stack-action">{item.action}</span>}
              </span>
            )}
          </a>
        </Card>
      ))}
    </CardSwap>
  );
}
