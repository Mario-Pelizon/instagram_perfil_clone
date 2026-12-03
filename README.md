# Instagram — estudo de perfil

**Projeto de estudo de desenvolvimento web · HTML, CSS e JavaScript**

Recriação visual de um perfil, com cabeçalho, informações demonstrativas, grade de publicações e alternância de abas em JavaScript.

## O que observar no código

- Organização do perfil e da grade de publicações com CSS.
- Eventos e manipulação do DOM para alternar abas.
- Regras de layout para telas menores.

## Executar

Clone o repositório e sirva a pasta clone_perfil_insta/ por HTTP. Uma opção, com Python 3 instalado:

```sh
git clone https://github.com/Mario-Pelizon/instagram_perfil_clone.git
cd instagram_perfil_clone/clone_perfil_insta
python -m http.server 8000 --bind 127.0.0.1
```

Abra http://127.0.0.1:8000/index.html. Não existe etapa de build ou instalação de pacotes. Recursos externos exigem conexão.

## Estrutura

A entrada está em [clone_perfil_insta/index.html](clone_perfil_insta/index.html). css/ contém os estilos e images/ os recursos locais; GIFs e fontes/ícones usam serviços externos. As pastas e os nomes originais foram preservados para manter os links e o histórico.

## Escopo e limitações

Não há integração com o Instagram, login, edição de conta, seguidores reais ou busca funcional. Os números são dados demonstrativos do layout.

O projeto é apresentado como estudo de interface. A presença de bibliotecas ou de um arquivo .php não implica uma aplicação de produção. Não há suíte de testes automatizados nem configuração de build no código original. Veja [docs/VERIFICACAO.md](docs/VERIFICACAO.md).

## Direitos e dependências

Não foi localizada licença explícita do código autoral. Não foi aplicada uma licença ampla sobre material de terceiros. Instagram, logotipo, fotografia e GIFs conservam direitos dos respectivos titulares; não há afiliação declarada. Antes de reutilizar comercialmente ou hospedar uma demonstração pública, confirme os direitos de cada recurso. Consulte [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

[Voltar ao portfólio](https://github.com/Mario-Pelizon)
