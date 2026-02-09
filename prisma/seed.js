import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

  await prisma.movie.createMany({
      data: [
          {
              title: 'Inception',
              description:
                  'Um ladrão que rouba segredos corporativos através do uso de tecnologia de sonhos.',
              duration: 148,
              genre: 'Ficção Científica',
              rating: 8.8,
              available: true,
          },
          {
              title: 'O Poderoso Chefão',
              description:
                  'O patriarca de uma dinastia do crime organizado transfere o controle para seu filho.',
              duration: 175,
              genre: 'Drama',
              rating: 9.2,
              available: true,
          },
          {
              title: 'Batman: O Cavaleiro das Trevas',
              description:
                  'Quando a ameaça conhecida como Coringa emerge, Batman deve aceitar um dos maiores testes.',
              duration: 152,
              genre: 'Ação',
              rating: 9.0,
              available: true,
          },
          {
              title: 'O Rei Leão',
              description:
                  'Simba, um jovem leão, enfrenta o desafio de recuperar seu trono após a morte de seu pai.',
              duration: 88,
              genre: 'Animação',
              rating: 8.5,
              available: true,
          },
          {
              title: 'Matrix',
              description:
                  'Um hacker descobre que a realidade que ele conhece é uma simulação criada por máquinas.',
              duration: 136,
              genre: 'Ficção Científica',
              rating: 8.7,
              available: true,
          },
          {
              title: 'O Iluminado',
              description:
                  'Uma família isolada em um hotel descobre que o local possui uma presença sinistra.',
              duration: 146,
              genre: 'Terror',
              rating: 8.4,
              available: true,
          },
          {
              title: 'Parasita',
              description:
                  'Toda a família de Ki-taek está desempregada, vivendo num porão sujo e apertado.',
              duration: 132,
              genre: 'Suspense',
              rating: 8.6,
              available: true,
          },
          {
              title: 'Cidade de Deus',
              description:
                  'Nas favelas do Rio de Janeiro, dois rapazes seguem caminhos diferentes na vida.',
              duration: 130,
              genre: 'Drama',
              rating: 8.6,
              available: true,
          },
          {
              title: 'Questão de Honra',
              description:
                  'Um advogado militar defende fuzileiros navais acusados de assassinato em Guantánamo.',
              duration: 138,
              genre: 'Drama',
              rating: 7.7,
              available: true,
          },
          {
              title: 'Divertida Mente 2',
              description:
                  'Riley entra na adolescência e novas emoções começam a surgir na central de controle.',
              duration: 96,
              genre: 'Animação',
              rating: 8.1,
              available: true,
          },
      ],
  });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
