export const categories = [
  { name: 'Fiction', count: 184, image: 'photo-1519682337058-a94d519337bc', tone: '#d8b799' },
  { name: 'Self Development', count: 96, image: 'photo-1455390582262-044cdead277a', tone: '#c4c6a9' },
  { name: 'Technology', count: 72, image: 'photo-1518770660439-4636190af475', tone: '#aabac0' },
  { name: 'Business', count: 68, image: 'photo-1481627834876-b7833e8f5570', tone: '#c7ae8c' },
  { name: 'Science', count: 54, image: 'photo-1532094349884-543bc11b234d', tone: '#b7c8b7' },
  { name: 'Biography', count: 48, image: 'photo-1506794778202-cad84cf45f1d', tone: '#d5b9ab' },
  { name: 'Romance', count: 81, image: 'photo-1474552226712-ac0f0961a954', tone: '#d9aaa5' },
  { name: 'Mystery & Thriller', count: 63, image: 'photo-1518709268805-4e9042af9f23', tone: '#9da69f' },
]

const catalog = [
  ['The Midnight Library', 'Matt Haig', 'Fiction', 4.8, 24, 599, '9780525559474', 'Between life and death there is a library, and within that library, the shelves go on forever. Every book offers a chance to try another life you could have lived.'],
  ['Atomic Habits', 'James Clear', 'Self Development', 4.9, 189, 499, '9780735211292', 'An easy and proven way to build good habits and break bad ones. Tiny changes, remarkable results.'],
  ['The Psychology of Money', 'Morgan Housel', 'Business', 4.7, 152, 449, '9780857197689', 'Timeless lessons on wealth, greed, and happiness through a collection of short stories about the ways people think about money.'],
  ['Educated', 'Tara Westover', 'Biography', 4.8, 98, 529, '9780399590504', 'Born to survivalists in the mountains of Idaho, Tara Westover was seventeen the first time she set foot in a classroom.'],
  ['Ikigai', 'Héctor García & Francesc Miralles', 'Self Development', 4.6, 121, 399, '9780143130727', 'The Japanese secret to a long and happy life: discover your ikigai, or reason for being.'],
  ['The Silent Patient', 'Alex Michaelides', 'Mystery & Thriller', 4.7, 88, 479, '9781250301697', 'Alicia Berenson’s life is seemingly perfect. An acclaimed painter married to an in-demand fashion photographer, she lives in a grand house.'],
  ['Project Hail Mary', 'Andy Weir', 'Science', 4.9, 76, 699, '9780593135204', 'A lone astronaut must save the earth from disaster in this cinematic tale of science, survival, and unlikely friendship.'],
  ['The Song of Achilles', 'Madeline Miller', 'Romance', 4.8, 132, 549, '9780062060624', 'A dazzling retelling of the Iliad, told through the story of Achilles and Patroclus.'],
  ['Sapiens', 'Yuval Noah Harari', 'Science', 4.7, 210, 649, '9780062316097', 'A brief history of humankind, from the Stone Age to the Silicon Age.'],
  ['Deep Work', 'Cal Newport', 'Self Development', 4.6, 91, 459, '9781455586691', 'Rules for focused success in a distracted world. Learn to cultivate deep work and thrive.'],
  ['The House in the Cerulean Sea', 'TJ Klune', 'Fiction', 4.8, 64, 599, '9781250217288', 'A magical island, six wonderfully unusual children, and one quiet case worker about to discover the meaning of family.'],
  ['Dune', 'Frank Herbert', 'Science', 4.7, 144, 599, '9780441172719', 'Set on the desert planet Arrakis, Dune is the story of Paul Atreides and a journey beyond imagination.'],
  ['The Creative Act', 'Rick Rubin', 'Self Development', 4.7, 58, 799, '9780593652886', 'A beautiful course of study that illuminates the path of the artist as a road we can all follow.'],
  ['Tomorrow, and Tomorrow, and Tomorrow', 'Gabrielle Zevin', 'Fiction', 4.6, 87, 649, '9780593321201', 'A dazzling and profoundly moving novel about the magic of friendship and the creative spirit.'],
  ['The Lean Startup', 'Eric Ries', 'Business', 4.5, 97, 499, '9780307887894', 'How today’s entrepreneurs use continuous innovation to create radically successful businesses.'],
  ['The Code Breaker', 'Walter Isaacson', 'Biography', 4.6, 45, 749, '9781982115852', 'The story of Jennifer Doudna, gene editing, and the future of the human race.'],
  ['The Thursday Murder Club', 'Richard Osman', 'Mystery & Thriller', 4.6, 73, 529, '9781984880963', 'Four unlikely friends meet weekly to investigate unsolved murders. Their first case is closer than they think.'],
  ['A Court of Thorns and Roses', 'Sarah J. Maas', 'Romance', 4.7, 114, 599, '9781635575569', 'A huntress is captured by a faerie lord and drawn into a dangerous, enchanted world.'],
  ['The Design of Everyday Things', 'Don Norman', 'Technology', 4.6, 49, 699, '9780465050659', 'A powerful primer on how design serves as the communication between object and user.'],
  ['Thinking, Fast and Slow', 'Daniel Kahneman', 'Science', 4.6, 105, 599, '9780374533557', 'An exploration of the two systems that drive the way we think, and the biases that shape our choices.'],
  ['The Alchemist', 'Paulo Coelho', 'Fiction', 4.8, 242, 399, '9780062315007', 'A shepherd boy follows his dream across the desert in search of a treasure — and his own legend.'],
  ['Start with Why', 'Simon Sinek', 'Business', 4.5, 82, 449, '9781591846444', 'A bold new view on the great leaders who inspire action by starting with why.'],
  ['Maybe You Should Talk to Someone', 'Lori Gottlieb', 'Biography', 4.7, 53, 579, '9781328662057', 'A therapist finds herself in therapy, in this hilarious and deeply moving story of human connection.'],
  ['The Guest List', 'Lucy Foley', 'Mystery & Thriller', 4.5, 68, 499, '9780062868930', 'A wedding celebration turns deadly on a remote island off the coast of Ireland.'],
]

export const books = catalog.map(([title, author, category, rating, reviews, price, isbn, description], index) => ({
  id: `book-${index + 1}`,
  title, author, category, rating, reviews, price, isbn, description,
  originalPrice: Math.round(price * (index % 3 === 0 ? 1.24 : 1.18) / 10) * 10,
  cover: `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`,
  color: ['#53695b', '#a97c5d', '#444f62', '#8e6053', '#6d7762', '#35444a', '#b08c64', '#68506a'][index % 8],
  tag: index < 6 ? 'Bestseller' : index < 10 ? 'New arrival' : '',
}))

export const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
