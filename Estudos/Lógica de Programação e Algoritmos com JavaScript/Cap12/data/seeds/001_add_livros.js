exports.seed = function (knex) {
  return knex('livros').del()
  .then(function(){
    return knex('livros').insert([
      {
        titulo: 'Web Design Responsivo', autor: 'Mauricio Samy Silva', ano: 2014, preco: 73.0, foto:'http://s3.novatec.com.br/capas/9788575223925.jpg',
      },
      {
        titulo: 'Proteção Moderna de Dados', autor: 'W. Curtis Preston', ano: 2021, preco: 97.0, foto: 'http://s3.novatec.com.br/capas/9786586057843.jpg',
      },
      {
        titulo: 'SQL em 10 Minutos por Dia', autor: 'Ben Forta', ano: 2021, preco: 79.0, foto: 'http://s3.novatec.com.br/capas/9788575226322.jpg',
      },
    ])
  })
}