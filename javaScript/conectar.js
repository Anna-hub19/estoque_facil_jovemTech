
/* =========================================
   STOCKFLOW - CONEXÃO SUPABASE
========================================= */

(function () {

    const SUPABASE_URL =
        'https://ixdahuopmbfpbuevhlfg.supabase.co';

    // Utilize sua chave pública anon atual.
   const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml4ZGFodW9wbWJmcGJ1ZXZobGZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM1Njk4NjksImV4cCI6MjEwOTE0NTg2OX0.vvl7JXEWgZEe8qJ4JR4Ft5fPXyVlTjywQmdCmUiiuWg';


    // Verifica se a biblioteca foi carregada.
    if (!window.supabase || !window.supabase.createClient) {

        console.error(
            'Erro: biblioteca do Supabase não encontrada.'
        );

        return;
    }

    // Evita criar clientes duplicados.
    if (window._supabase) {
        console.log('Supabase já estava inicializado.');
        return;
    }

    // Inicializa o cliente global.
    window._supabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );

    console.log(
        'StockFlow: conexão Supabase inicializada!',
        window._supabase
    );

})();

