const input={
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": {
        "base": "10",
        "value": "4"
    },
    "2": {
        "base": "2",
        "value": "111"
    },
    "3": {
        "base": "10",
        "value": "12"
    },
    "6": {
        "base": "4",
        "value": "213"
    }
}
function getSecret(data) {
    const k = data.keys.k;
    const points = [];

    for (const key in data) {
        if (!isNaN(key)) {
            const x = parseInt(key);
            const base = parseInt(data[key].base);
            const value = data[key].value;
            const y = parseInt(value, base);
            points.push({ x, y });
        }
    }

    const requiredPoints = points.slice(0, k);

    let secret = 0;
    
    for (let j = 0; j < k; j++) {
        let term = requiredPoints[j].y;
        for (let i = 0; i < k; i++) {
            if (i !== j) {
                term *= (0 - requiredPoints[i].x) / (requiredPoints[j].x - requiredPoints[i].x);
            }
        }
        secret += term;
    }
    
    return Math.round(secret);
}

const secret = getSecret(input);
console.log(`${secret}`);
