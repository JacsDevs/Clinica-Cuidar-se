// Dados da clínica: único lugar para telefone, endereço, horários e registros.
// Alimenta o cabeçalho, o rodapé, os links e os dados estruturados do Google.
export const clinica = {
  nome: "Cuidar-se",
  nomeCompleto: "Cuidar-se | Clínica Médica e Vacinação",
  cnpj: "49.267.127/0001-60",
  responsavelTecnica: { nome: "Dra. Lueine Castro Barradas", registro: "CRM-PA 18364" },
  whatsapp: { numero: "5591985807373", exibicao: "(91) 98580-7373" },
  email: "clinicacuidarse.mf@gmail.com",
  instagram: { url: "https://www.instagram.com/clinica.cuidarse", usuario: "@clinica.cuidarse" },
  endereco: {
    rua: "Rua Nazeazeno Ferreira, 62",
    bairro: "Padre Luiz",
    cidade: "Bragança",
    uf: "PA",
    cep: "68600-000",
    referencia: "Próximo ao CAPS Infantil",
  },
  geo: { latitude: -1.0488593, longitude: -46.768681 },
  mapaUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Nazeazeno+Ferreira+62+Padre+Luiz+Bragan%C3%A7a+PA",
  horarios: [
    {
      rotulo: "Segunda a sexta",
      dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      turnos: [
        { abre: "08:30", fecha: "12:30", texto: "8h30 às 12h30" },
        { abre: "14:30", fecha: "18:30", texto: "14h30 às 18h30" },
      ],
    },
    {
      rotulo: "Sábado",
      dias: ["Saturday"],
      turnos: [{ abre: "08:30", fecha: "12:00", texto: "8h30 às 12h" }],
    },
  ],
} as const;

/** Link do WhatsApp da clínica com o texto exato da mensagem. */
export function linkWhatsapp(texto: string) {
  return `https://wa.me/${clinica.whatsapp.numero}?text=${encodeURIComponent(texto)}`;
}

/** Link do WhatsApp da clínica com um pedido: "Olá! Vim pelo site e ...". */
export function whatsappUrl(pedido = "gostaria de agendar uma consulta.") {
  return linkWhatsapp(`Olá! Vim pelo site e ${pedido}`);
}
