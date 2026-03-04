import { randomEmail, randomName, randomPassword } from './random';
 
export class UserFactory {
 
    static createValidUser() {
        const password = randomPassword();
 
        return {
            name: randomName(),
            email: randomEmail(),
            password,
            confirmPassword: password,
        };
    }
 
    static createInvalidPasswordUser() {
        return {
            name: 'InvalidUser',
            email: randomEmail(),
            password: '123456',
            confirmPassword: '654321',
        };
    }
}