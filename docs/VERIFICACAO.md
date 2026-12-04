# Verificação da manutenção

Revisão em dezembro de 2026, preservando a primeira versão Git de 18/12/2022.

Executado em Chromium real automatizado, com inspeção de capturas em desktop (1440 px) e celular (390 px): Quatro abas, uma aba visível por vez, teclado, dez exemplos por aba, pesquisa, estado vazio, imagens locais e alternativa quando os GIFs falham, sem transbordamento horizontal em 390 px.

Nenhuma exceção JavaScript observada nos cenários exercitados. Sintaxe dos scripts verificada pelo Node. O teste de GIF indisponível bloqueou deliberadamente as URLs externas e conferiu a alternativa local. Os testes são de manutenção, não certificação de acessibilidade completa ou compatibilidade com todos os navegadores.

Os projetos continuam estáticos, sem etapa de build e sem backend. A suíte de verificação desta revisão foi executada externamente, sem acrescentar dependências de desenvolvimento ao exercício.

Arquivos e bibliotecas originais preservados; novas alterações publicadas em commit descendente do histórico existente. Imagens locais de exemplo descritas em IMAGENS.md. Recursos externos e mídias originais conservam suas limitações de acesso e direitos. Nenhuma nova implantação pública foi realizada.
