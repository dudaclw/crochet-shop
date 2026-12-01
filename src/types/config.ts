export interface ConfiguracaoGlobal {
  whatsappNumero: string;
  whatsappTemplateProntaEntrega: (nomeProduto: string) => string;
  whatsappTemplateSobEncomenda: (nomeProduto: string) => string;
  /** conversa sem peça específica (botão do topo e do hero) */
  whatsappTemplateGeral: string;
  instagramHandle: string;
  horarioAtendimento: string;
  logoPlaceholder: string;
  nomeAtelie: string;
  tagline: string;
}
