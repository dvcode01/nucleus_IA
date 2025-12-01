import './style.css'
import { createOpenRouter } from '@openrouter/ai-sdk-provider'
import { streamText } from 'ai'

const openrouter = createOpenRouter({
    apiKey: import.meta.env.VITE_OPENROUTER_KEY,
});


const formulario = document.querySelector('#form');
const inputPrompt = document.querySelector('#prompt');
const appContainer = document.querySelector('#app');
const submitBtn = document.querySelector('#submit');

formulario.addEventListener('submit', initApp);

function initApp(e){
    e.preventDefault();

    const prompt = inputPrompt.value;
    if(prompt.trim() === ''){
        alert('La consulta no puede estar vacía')
        return;
    }

    submitBtn.disabled = true;

    limpiarHTML(); 
    generarPrompt(prompt)   
}

async function generarPrompt(prompt){
    const result = streamText({
        model: openrouter('openai/gpt-oss-20b:free'),
        prompt,
        system: 'Eres un programador con 30 años de experiencia',
        temperature: 0.5
    });

    for await (const text of result.textStream) {
        appContainer.append(text);
    }

    submitBtn.disabled = false;
}


function limpiarHTML(){
    while(appContainer.firstChild){
        appContainer.removeChild(appContainer.firstChild);
    }
}

