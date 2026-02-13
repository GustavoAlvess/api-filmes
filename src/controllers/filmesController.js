import * as model from '../models/filmeModel.js';

export const getAll = async (req, res) => {
    try {
        const Movie = await model.findAll(req.query);

        if (!Movie || Movie.length === 0) {
            return res.status(200).json({
                message: 'Nenhum registro encontrado.',
            });
        }
        res.json(Movie);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registros' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }

        const { title, description, duration, genre, rating, available } = req.body;

        // Suas validações (mantenha como estão)
        if (!title || title.length < 3) return res.status(400).json({ error: 'O título (title) é obrigatório e deve ter ao menos 3 caracteres!' });
        if (!description || description.length < 10) return res.status(400).json({ error: 'A descrição (description) é obrigatório e deve ter ao menos 10 caracteres!' });
        if (duration <= 0 || duration > 300) return res.status(400).json({ error: 'A duração (duration) deve ser um número positivo, e menor que 300 minutos!' });

        const validGenres = ['Ação', 'Comédia', 'Drama', 'Terror', 'Suspense', 'Animação', 'Ficção Científica', 'Romance'];
        if (!genre || !validGenres.includes(genre)) return res.status(400).json({ error: 'O gênero (genre) é obrigatório e deve estar entre esses gêneros:' + validGenres.join(', ') });

        if (rating < 0 || rating > 10) return res.status(400).json({ error: ' A nota (rating) deve estar entre 0 e 10' });

        const existingMovie = await model.movie.findUnique({ where: { title } });
        if (existingMovie) return res.status(400).json({ error: ' O título (title) já existe. Escolha outro título!' });

        // Validação da Regra 10 (Sua mensagem personalizada)
        if (available === false || available === 'false') {
            return res.status(400).json({ error: ' Todo filme deve ser registrado como disponível, filmes que não estão disponíveis não podem ser registrados!' });
        }


        const movie = await model.movie.create({
            data: {
                title,
                description,
                duration: parseInt(duration),
                genre: genre,
                rating: parseFloat(rating),
            }
        });

        res.status(201).json({
            message: 'Registro cadastrado com sucesso!',
            data: movie,
        });

    } catch (error) {
        console.error('Erro detalhado:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o registro.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Registro não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registro' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, duration, genre, rating, available } = req.body; // Extrair do body

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Corpo da requisição vazio.' });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.movie.findUnique({ where: { id: parseInt(id) } });
        if (!exists) {
            return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
        }

        // Correção da lógica de disponibilidade
        if (available === false || available === 'false') {
            return res
                .status(400)
                .json({ error: 'Filmes que não estão disponíveis não podem ser atualizados' });
        }

        // Usar a função que você definiu no seu model file
        const data = await model.update(id, req.body);

        res.json({
            message: `O registro "${data.title}" foi atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar registro' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.movie.findUnique({ where: { id: parseInt(id) } });

        if (!exists) {
            return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        }

        // Correção: usar exists.rating para validar a nota do filme encontrado
        if (exists.rating >= 9) {
            return res
                .status(400)
                .json({ error: 'Filmes com nota maior ou igual a 9 não podem ser deletados' });
        }

        await model.remove(id);
        res.json({
            message: `O registro "${exists.title}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar registro' });
    }
};
