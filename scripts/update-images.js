const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, '../db/custom.db');
const db = new Database(dbPath);

console.log('Updating images in SQLite database...');

// Update destinations with authentic photography
db.prepare(`UPDATE Destination SET image = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80' WHERE name = 'India'`).run();
db.prepare(`UPDATE Destination SET image = 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop&q=80' WHERE name = 'Thailand'`).run();
db.prepare(`UPDATE Destination SET image = 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&auto=format&fit=crop&q=80' WHERE name = 'Turkey'`).run();
db.prepare(`UPDATE Destination SET image = 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Emirates%' OR name = 'UAE'`).run();

// Update hospitals
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Medanta%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Indraprastha Apollo%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Bumrungrad%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Artemis%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Max Super%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Medicana%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%BLK%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Medical Park%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Zulekha%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Proton%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Fortis%'`).run();
db.prepare(`UPDATE Hospital SET image = 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80' WHERE name LIKE '%Quironsalud%'`).run();

// Update doctors
db.prepare(`UPDATE Doctor SET image = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face' WHERE name LIKE '%Trehan%'`).run();
db.prepare(`UPDATE Doctor SET image = 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face' WHERE name LIKE '%Muthu%'`).run();
db.prepare(`UPDATE Doctor SET image = 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face' WHERE name LIKE '%Rajput%'`).run();
db.prepare(`UPDATE Doctor SET image = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face' WHERE name LIKE '%Khanna%'`).run();
db.prepare(`UPDATE Doctor SET image = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face' WHERE name LIKE '%Vaishya%'`).run();
db.prepare(`UPDATE Doctor SET image = 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=400&fit=crop&crop=face' WHERE name LIKE '%Shukla%'`).run();

// Update procedures
db.prepare(`UPDATE Procedure SET image = 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80' WHERE image LIKE '%placehold.co%'`).run();

console.log('Database images successfully updated!');
db.close();
