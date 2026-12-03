exports.up = function(knex) {
  return knex.schema.createTable('livros', (table) => {
    table.increments('id').primary();
    table.string('titulo', 80).notNullable();
    table.string('autor', 60).notNullable();
    table.integer('ano').notNullable();
    table.decimal('preco', 9, 2).notNullable();
    table.string('foto', 100).notNullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('livros');
};