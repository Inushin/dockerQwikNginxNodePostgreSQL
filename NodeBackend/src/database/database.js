import Sequelize from 'sequelize';

export const sequelize = new Sequelize(
  process.env.APP_DB_NAME ?? 'docker',
  process.env.APP_DB_USER ?? 'docker',
  process.env.APP_DB_PASS ?? 'docker',
  {
    host: process.env.APP_DB_HOST ?? 'db',
    port: Number(process.env.APP_DB_PORT) || 5432,
    dialect: 'postgres',
  },
);

