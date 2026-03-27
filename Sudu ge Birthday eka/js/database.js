// Dexie.js Configuration for 'Our Love Story'
const db = new Dexie("LoveStoryDB");

// Define Schema
db.version(1).stores({
    memories: '++id, title, description, date, category', // category: happy/struggle
    wishes: '++id, message, timestamp',
    notes: '++id, content'
});

// Seed data if empty
db.on('populate', async () => {
    // Some sample memories for the timeline
    await db.memories.bulkAdd([
        { title: 'The First Hello', description: 'The day we first started talking. I was so nervous but excited.', date: '2023-01-01', category: 'happy' },
        { title: 'Our First Fight', description: 'We argued over something silly, but making up made us stronger.', date: '2023-03-15', category: 'struggle' },
        { title: 'The Best Trip', description: 'Traveling together for the first time was magical and unforgettable.', date: '2023-08-10', category: 'happy' }
    ]);

    // Daily reasons why I love you
    await db.notes.bulkAdd([
        { content: "I love your smile, it lights up my world." },
        { content: "I love how you care for me even when I'm cranky." },
        { content: "I love the way we understand each other without words." },
        { content: "I love your determination and strength." },
        { content: "I love that you are my absolute best friend in the world." }
    ]);
});

// Helper function to fetch a random love note
async function getRandomNote() {
    try {
        const notes = await db.notes.toArray();
        if (notes.length > 0) {
            const randomIndex = Math.floor(Math.random() * notes.length);
            return notes[randomIndex].content;
        }
        return "You mean the world to me.";
    } catch (e) {
        console.error("Error fetching notes:", e);
        return "You are my everything.";
    }
}
