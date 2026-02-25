export async function sendMessage(message: string) {
    const response = await fetch('http://localhost:3333/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
    });

    if (!response.ok) {
        throw new Error('Erro ao falar com a IA')
    }

    const data = await response.json();
    return data.response as string;
}