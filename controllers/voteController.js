 
let candidates = [
    { id: '1', name: 'Hello', votes: 0 },
    { id: '2', name: ',', votes: 0 },
    { id: '3', name: 'world', votes: 0 }
];


const getCandidates = (req, res) => {

    const minVotes = req.query.min; 
    
    if (minVotes) {
        const filtered = candidates.filter(c => c.votes >= Number(minVotes));
        return res.json(filtered);
    }
    
    res.json(candidates);
};


const voteForCandidate = (req, res) => {
    const { id } = req.params; 
    
    const candidate = candidates.find(c => c.id === id);
    if (candidate) {
        candidate.votes += 1;
        res.json({ message: 'Голос принят!', candidate });
    } else {
        res.status(404).json({ message: 'Кандидат не найден' });
    }
};


const addCandidate = (req, res) => {
    
    const { name } = req.body; 
    
    if (!name) {
        return res.status(400).json({ message: 'Имя кандидата обязательно' });
    }

    const newCandidate = {
        id: (candidates.length + 1).toString(),
        name: name,
        votes: 0
    };

    candidates.push(newCandidate);
    res.status(201).json({ message: 'Вариант добавлен', newCandidate });
};

module.exports = { getCandidates, voteForCandidate, addCandidate };