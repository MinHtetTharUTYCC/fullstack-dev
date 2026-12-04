type User = { name: string; from: string };
type Post = { title: string; content: string };

type Feed = User & Post;

const feedOne: Feed = {
    name: 'John Doe',
    from: 'New York',
    title: 'My First Post',
    content: 'This is the content of my first post.',
};

const feedTwo: Feed = {
    name: 'Michael Smith',
    from: 'Los Angeles',
    title: 'My Second Post',
    content: 'This is the content of my second post.',
};

const myNewFeed: Feed[] = [feedOne, feedTwo];
