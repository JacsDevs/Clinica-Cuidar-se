import { IconeCerto } from "./icones";

/** Lista com sinal de "certo" em cada item. */
export default function ListaCerta({
  itens,
  className = "",
  classeItem = "",
  classeIcone = "text-cafe",
}: {
  itens: string[];
  className?: string;
  classeItem?: string;
  classeIcone?: string;
}) {
  return (
    <ul className={className}>
      {itens.map((item) => (
        <li key={item} className={`flex gap-3 ${classeItem}`}>
          <IconeCerto className={`mt-1 size-5 ${classeIcone}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
