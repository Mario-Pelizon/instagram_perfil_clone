# Instagram — estudo de perfil

**Projeto de estudo de desenvolvimento web · HTML, CSS e JavaScript**

Recriação visual de um perfil, com cabeçalho, informações demonstrativas, grade de publicações e alternância de abas em JavaScript.

## Origem e finalidade

**Primeira versão registrada no Git: 18 de dezembro de 2022.** Essa é a data do primeiro commit preservado; o início do desenvolvimento pode ter sido anterior.

Este projeto foi realizado como **aprendizado e teste para desenvolvimentos futuros de projetos e técnicas usados no Masterteacher**, conforme o contexto informado pelo autor. É um exercício independente: não é apresentado como produto oficial, implementação de produção ou comprovação de vínculo com as marcas reproduzidas.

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

Há pesquisa local dos exemplos e alternância de abas por mouse e teclado. Não há integração com o Instagram, login, edição de conta ou seguidores reais. Os números são dados demonstrativos do layout. O projeto é apresentado apenas como um estudo de interface.


