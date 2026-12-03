
// ============================================
// STOCKFLOW - CONEXÃO COM SUPABASE
// ============================================

const SUPABASE_URL = 'https://ixdahuopmbfpbuevhlfg.supabase.co';

// Coloque aqui sua chave pública anon atual
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml4ZGFodW9wbWJmcGJ1ZXZobGZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM1Njk4NjksImV4cCI6MjEwOTE0NTg2OX0.vvl7JXEWgZEe8qJ4JR4Ft5fPXyVlTjywQmdCmUiiuWg';

// Verifica se a biblioteca foi carregada
if (!window.supabase) {
    console.error('Biblioteca do Supabase não foi carregada!');
    throw new Error('Supabase JS não encontrado.');
}

// Cria o cliente global
window._supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log('StockFlow: Supabase inicializado com sucesso!');
