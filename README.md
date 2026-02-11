# Sistema de Triagem e Reserva - Almoxarifado SENAI

Um sistema web **simples e leve** para gerenciar filas, emissão de senhas digitais e reserva de componentes eletrônicos no almoxarifado do SENAI.

## 🎯 Características

✅ **Sem dependências** - Apenas HTML, CSS e JavaScript puro  
✅ **Leve e rápido** - Funciona em qualquer navegador  
✅ **Dados persistentes** - Usa localStorage para salvar informações  
✅ **Responsivo** - Funciona em desktop, tablet e celular  
✅ **4 Painéis integrados** - Aluno, Componentes, Fila e Almoxarifado  

## 📋 Funcionalidades

### 1. **Painel do Aluno** 👤
- Emissão de senhas digitais (Nome + Bancada)
- Visualização do status da fila em tempo real
- Histórico de senhas geradas
- Seleção de componentes para reserva

### 2. **Catálogo de Componentes** 📦
- Resistor 1kΩ
- Capacitor 10µF
- LED Vermelho 5mm
- Transistor 2N2222
- Diodo 1N4007
- TRIAC BT136
- Optoacoplador PC817
- Multímetro Digital

### 3. **Painel de Fila** ⏱️
- Visualização em tempo real da fila
- Status: Aguardando → Chamado → Finalizado
- Identificação do aluno e bancada

### 4. **Painel do Almoxarifado** 🏪
- Gerenciamento de atendimento (Chamar Próximo, Finalizar)
- Gestão de estoque (Aumentar/Diminuir quantidade)
- Histórico completo de atendimentos
- Estatísticas de fila

## 🚀 Como Usar

### Opção 1: Abrir arquivo local
1. Descompacte o arquivo `almoxarifado_simples.zip`
2. Abra o arquivo `index.html` no navegador
3. Pronto! O sistema está funcionando

### Opção 2: Usar um servidor local (recomendado)

**Com Python 3:**
```bash
cd almoxarifado_simples
python -m http.server 8000
# Acesse: http://localhost:8000
```

**Com Node.js (http-server):**
```bash
npm install -g http-server
cd almoxarifado_simples
http-server
# Acesse: http://localhost:8080
```

**Com PHP:**
```bash
cd almoxarifado_simples
php -S localhost:8000
# Acesse: http://localhost:8000
```

## 📁 Estrutura de Arquivos

```
almoxarifado_simples/
├── index.html      # Estrutura HTML
├── styles.css      # Estilos e layout
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 💾 Armazenamento de Dados

O sistema utiliza **localStorage** do navegador:
- Senhas geradas são salvas automaticamente
- Status de atendimento é atualizado em tempo real
- Quantidade de componentes é persistida
- Os dados permanecem entre sessões

**Para limpar os dados:**
1. Abra o DevTools (F12)
2. Vá para "Application" → "Local Storage"
3. Clique em "Clear All"

## 🎨 Design

- **Tema claro e profissional**
- **Cores institucionais** (Azul, Verde, Vermelho, Laranja)
- **Responsivo** para todos os tamanhos de tela
- **Ícones intuitivos** em cada seção

## 🔧 Personalização

### Adicionar novos componentes

Edite o arquivo `script.js` e modifique o array `COMPONENTES`:

```javascript
const COMPONENTES = [
    { id: '1', nome: 'Seu Componente', categoria: 'Categoria', quantidade: 50, descricao: 'Descrição' },
    // ... adicione mais
];
```

### Alterar cores

Edite o arquivo `styles.css` e modifique as variáveis CSS:

```css
:root {
    --primary: #2563eb;        /* Azul principal */
    --success: #16a34a;        /* Verde */
    --danger: #dc2626;         /* Vermelho */
    --warning: #ea580c;        /* Laranja */
}
```

## 📱 Compatibilidade

- ✅ Chrome/Edge (versão 90+)
- ✅ Firefox (versão 88+)
- ✅ Safari (versão 14+)
- ✅ Opera (versão 76+)
- ✅ Navegadores móveis (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

**Problema:** Os dados não estão sendo salvos
- **Solução:** Verifique se o localStorage está habilitado no navegador

**Problema:** O arquivo não abre no navegador
- **Solução:** Use um servidor local (veja "Como Usar")

**Problema:** Interface desalinhada no celular
- **Solução:** Atualize o navegador ou tente outro navegador

## 📝 Notas Importantes

1. **Dados Locais**: Os dados são armazenados apenas no navegador local
2. **Múltiplos Usuários**: Cada navegador/dispositivo tem seus próprios dados
3. **Sem Backend**: Este é um sistema 100% frontend
4. **Sem Login**: Qualquer pessoa pode acessar todas as funcionalidades

## 🎓 Desenvolvido para

**SENAI** - Serviço Nacional de Aprendizagem Industrial

## 📄 Licença

MIT - Livre para usar e modificar

---

**Versão:** 1.0.0  
**Data:** Fevereiro 2026  
**Tecnologia:** HTML5 + CSS3 + JavaScript ES6
