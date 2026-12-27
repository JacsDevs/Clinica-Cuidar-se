export const soNumeros = (texto: string) => texto.replace(/\D/g, "");

/** Data em dd/mm/aaaa que existe, a partir de 1900 e não futura. Senão, `null`. */
export function lerData(texto: string): Date | null {
  const partes = texto.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) return null;
  const [dia, mes, ano] = partes.slice(1).map(Number);
  const data = new Date(ano, mes - 1, dia);
  const existe = data.getDate() === dia && data.getMonth() === mes - 1;
  return existe && ano >= 1900 && data <= new Date() ? data : null;
}

/** Idade em anos completos, ou `null` se a data não for válida. */
export function calcularIdade(nascimento: string): number | null {
  const data = lerData(nascimento);
  if (!data) return null;
  const hoje = new Date();
  const faltaAniversario =
    hoje.getMonth() < data.getMonth() ||
    (hoje.getMonth() === data.getMonth() && hoje.getDate() < data.getDate());
  return hoje.getFullYear() - data.getFullYear() - (faltaAniversario ? 1 : 0);
}

export function cpfValido(cpf: string): boolean {
  const d = soNumeros(cpf);
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  return [9, 10].every((n) => {
    let soma = 0;
    for (let j = 0; j < n; j++) soma += Number(d[j]) * (n + 1 - j);
    return ((soma * 10) % 11) % 10 === Number(d[n]);
  });
}

/** Formatação enquanto a pessoa digita. */
export const mascaras = {
  data: (texto: string) =>
    soNumeros(texto)
      .slice(0, 8)
      .replace(/^(\d\d)(\d)/, "$1/$2")
      .replace(/^(\d\d\/\d\d)(\d)/, "$1/$2"),
  cpf: (texto: string) =>
    soNumeros(texto)
      .slice(0, 11)
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2")
      .replace(/^(.{11})(\d)/, "$1-$2"),
  celular: (texto: string) => {
    let d = soNumeros(texto);
    if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
    d = d.slice(0, 11);
    if (d.length < 3) return d;
    if (d.length < 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, -4)}-${d.slice(-4)}`;
  },
};
