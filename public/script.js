
async function loadOptions() {
    const res = await fetch('/api/candidates');
    const data = await res.json();
    
    const list = document.getElementById('options-list');
    list.innerHTML = '';

    data.forEach(item => {
        const div = document.createElement('div');
        div.className = 'option';
        div.innerHTML = `
            <span><b>${item.name}</b> — Голосов: ${item.votes}</span>
            <button onclick="vote('${item.id}')">Vote (+1)</button>
        `;
        list.appendChild(div);
    });
}

async function vote(id) {
    await fetch(`/api/vote/${id}`, { method: 'POST' });
    loadOptions(); 
}


async function addOption() {
    const name = document.getElementById('new-option').value;
    if(!name) return;

    await fetch('/api/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
    });
    
    document.getElementById('new-option').value = '';
    loadOptions();
}

loadOptions();