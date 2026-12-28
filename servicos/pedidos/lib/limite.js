/**
 * Freio de uso, para um robô não gastar a cota do plano.
 * A contagem fica na memória da função: recomeça quando a Vercel troca a instância, então é um freio e não uma garantia.
 */
const JANELA = 10 * 60 * 1000;
const POR_IP = 30;
const DIA = 24 * 60 * 60 * 1000;
const POR_DIA = 1000;

export function criarLimite() {
  let porIp = new Map();
  let inicioJanela = 0;
  let inicioDia = 0;
  let doDia = 0;
  /** Conta a requisição e diz se ela passou do limite. */
  return (ip, agora = Date.now()) => {
    if (agora - inicioJanela >= JANELA) {
      porIp = new Map();
      inicioJanela = agora;
    }
    if (agora - inicioDia >= DIA) {
      doDia = 0;
      inicioDia = agora;
    }
    const usadas = (porIp.get(ip) ?? 0) + 1;
    porIp.set(ip, usadas);
    if (usadas > POR_IP || doDia >= POR_DIA) return true;
    doDia++;
    return false;
  };
}
