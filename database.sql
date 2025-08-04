-- Script SQL para criar o banco de dados da Pizzaria
-- Senha MySQL: 91250401@Stenck

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS pizzaria_app;
USE pizzaria_app;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id VARCHAR(255) PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    login VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    numero VARCHAR(20) NOT NULL,
    endereco TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id VARCHAR(255) PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    categoria ENUM('pizza', 'bebida', 'combo', 'doce') NOT NULL,
    imagem VARCHAR(500),
    destaque BOOLEAN DEFAULT FALSE,
    mais_vendido BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de pedidos
CREATE TABLE IF NOT EXISTS pedidos (
    id VARCHAR(255) PRIMARY KEY,
    usuario_id VARCHAR(255) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status ENUM('pendente', 'preparando', 'pronto', 'entregue', 'cancelado') DEFAULT 'pendente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabela de itens do pedido
CREATE TABLE IF NOT EXISTS itens_pedido (
    id VARCHAR(255) PRIMARY KEY,
    pedido_id VARCHAR(255) NOT NULL,
    produto_id VARCHAR(255) NOT NULL,
    quantidade INT NOT NULL,
    preco_unitario DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

-- Inserir produtos de exemplo
INSERT INTO produtos (id, nome, descricao, preco, categoria, destaque, mais_vendido) VALUES
('1', 'Frango com Catupiry', 'Molho de tomate, mussarela, frango desfiado, Catupiry original e orégano.', 45.90, 'pizza', TRUE, TRUE),
('2', 'Quatro Queijos', 'Molho de tomate, mussarela, provolone, parmesão, gorgonzola e orégano.', 42.90, 'pizza', TRUE, TRUE),
('3', 'Camarão com Cream Cheese', 'Molho especial, camarão salteado, cream cheese, cebolinha e orégano.', 58.90, 'pizza', TRUE, FALSE),
('4', 'Chocolate com Morango', 'Deliciosa pizza com chocolate derretido e fatias de morango fresco.', 38.90, 'doce', TRUE, FALSE),
('5', 'Coca Cola', 'Refrigerante Coca Cola 350ml', 6.90, 'bebida', FALSE, FALSE),
('6', 'Guaraná', 'Refrigerante Guaraná 350ml', 6.90, 'bebida', FALSE, FALSE),
('7', 'Água Mineral', 'Água Mineral 500ml', 3.90, 'bebida', FALSE, FALSE),
('8', 'Combo Família', '1 Pizza Grande (Tradicional ou Especial) + Refri 2L + Borda Recheada Grátis.', 89.90, 'combo', TRUE, FALSE),
('9', 'Combo Vegetariano', '1 Pizza Média (Vegetariana) + Salada Pequena + Suco Detox.', 65.90, 'combo', FALSE, FALSE),
('10', 'Combo Kids', '1 Mini Pizza de Brigadeiro + Batata Frita Média + Suco Natural.', 32.90, 'combo', FALSE, FALSE),
('11', 'Combo Amigos', '1 Pizza Grande (Especial) + 6 Cervejas Long Neck (330ml).', 129.90, 'combo', FALSE, FALSE),
('12', 'Combo Individual', '1 Mini Pizza (Tradicional) + 1 Bebida lata.', 25.90, 'combo', FALSE, FALSE),
('13', 'Combo Duplo', '2 Pizzas Médias (Tradicionais) + Refri 1L.', 75.90, 'combo', FALSE, FALSE);

-- Índices para melhor performance
CREATE INDEX idx_usuarios_login ON usuarios(login);
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_produtos_categoria ON produtos(categoria);
CREATE INDEX idx_produtos_destaque ON produtos(destaque);
CREATE INDEX idx_produtos_mais_vendido ON produtos(mais_vendido);
CREATE INDEX idx_pedidos_usuario ON pedidos(usuario_id);
CREATE INDEX idx_pedidos_status ON pedidos(status);
CREATE INDEX idx_itens_pedido_pedido ON itens_pedido(pedido_id); 