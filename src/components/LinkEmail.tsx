import { clinica } from "@/content/clinica";

export default function LinkEmail() {
  return (
    <a href={`mailto:${clinica.email}`} className="text-cafe underline hover:opacity-[.88]">
      {clinica.email}
    </a>
  );
}
