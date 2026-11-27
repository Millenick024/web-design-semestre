# PHP e infraestrutura web

No estilo Front Controller, um ponto de entrada concentra a recepção de requisições e encaminha cada rota para a lógica correspondente. O servidor web recebe o pedido do navegador; o PHP pode montar o HTML da resposta; o navegador carrega estilos, imagens e scripts e interage com a página.

- **Nginx:** servidor web, que pode servir arquivos estáticos ou encaminhar pedidos de PHP conforme sua configuração.
- **PHP:** executa a lógica do lado do servidor. A aplicação pode preparar dados e repassá-los a uma view.
- **OPcache:** guarda bytecode compilado de scripts PHP, reduzindo a necessidade de recompilação.
- **Docker:** reúne dependências e configurações do ambiente de execução em contêineres.

**Exercício de leitura:** siga o caminho da requisição de uma rota em [Atividade 4](../atividades/04-php-css-infraestrutura.md) até seu ponto de entrada. Diferencie o arquivo que processa a lógica do arquivo CSS que define a aparência.
