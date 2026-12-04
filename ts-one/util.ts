type User = {
    name: string;
    avatarUrl: string;
    age: number; // private property
    email?: string; // Optional property
};

type UserPreview = Pick<User, 'name' | 'avatarUrl'>; // Picks only name and age properties from User

type UserDetails = Omit<User, 'email'>; // Omits the email property from User

type UserUpdate = Partial<User>;
type UserRequied = Required<User>;

type ReadonlyUser = Readonly<User>;
