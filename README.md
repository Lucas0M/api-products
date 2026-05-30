# Api de categoria + produto (CRUD)

Tech: Node Express + Typescript + PostegreSQL(+ Prisma)

Categoria: 

id: autoincrement
nome string required

GET /categorias - Listar todas cat
POST / categorias - Criar uma cat

Produto:

id autoincrement
nome string required
preco float required
categoriaId field categoriaId reference id

GET /produtos - Listar todos produtos
GET /produtos/:id - Buscar um produto
POST /produtos - Criar um produto
PUT /produtos/:id - Atualizar um produto
DELETE /produtos/:id - Deletar um produto
