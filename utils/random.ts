export function randomString(length: number = 8): string {

    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';

    return Array.from({ length }, () =>

        chars[Math.floor(Math.random() * chars.length)]

    ).join('');

}

export function randomEmail(domain: string = 'test.com'): string {

    return `user_${randomString()}_${Date.now()}@${domain}`;

}

export function randomPassword(length: number = 10): string {

    const chars =

        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';

    return Array.from({ length }, () =>

        chars[Math.floor(Math.random() * chars.length)]

    ).join('');

}

const firstNames = [
    'James', 'John', 'Robert', 'Michael', 'William',
    'David', 'Richard', 'Joseph', 'Charles', 'Thomas',
    'Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth',
    'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen'
];
 
const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones',
    'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'
];
 
export function randomName(): string {
    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    return `${first} ${last}`;
}


